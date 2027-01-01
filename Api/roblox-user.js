
// Vercel Serverless Function — consulta pública de perfil Roblox.
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método não permitido." });
  }

  const username = String(req.query.username || "").trim();
  if (!username || username.length > 20 || !/^[A-Za-z0-9_]+$/.test(username)) {
    return res.status(400).json({ error: "Digite um nome de usuário Roblox válido." });
  }

  try {
    const userResponse = await fetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        usernames: [username],
        excludeBannedUsers: false
      })
    });

    if (userResponse.status === 429) {
      return res.status(429).json({ error: "Muitas consultas. Aguarde um pouco e tente novamente." });
    }
    if (!userResponse.ok) {
      return res.status(502).json({ error: "O Roblox está temporariamente indisponível. Tente novamente." });
    }

    const userData = await userResponse.json();
    const user = Array.isArray(userData.data) ? userData.data[0] : null;
    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado. Confira o nick." });
    }

    const thumbResponse = await fetch(
      `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${encodeURIComponent(user.id)}&size=150x150&format=Png&isCircular=false`,
      { headers: { "Accept": "application/json" } }
    );
    if (!thumbResponse.ok) {
      return res.status(502).json({ error: "Não foi possível carregar o avatar. Tente novamente." });
    }

    const thumbData = await thumbResponse.json();
    const avatar = thumbData?.data?.[0]?.imageUrl;
    if (!avatar) {
      return res.status(502).json({ error: "O Roblox não retornou a imagem do avatar." });
    }

    return res.status(200).json({
      id: user.id,
      name: user.name || username,
      displayName: user.displayName || user.name || username,
      avatar,
      profileUrl: `https://www.roblox.com/users/${user.id}/profile`
    });
  } catch {
    return res.status(502).json({ error: "Falha ao consultar o Roblox. Tente novamente." });
  }
}
