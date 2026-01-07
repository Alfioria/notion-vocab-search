export default async function handler(req, res) {
  // Lấy API key và Database ID từ biến môi trường
  const NOTION_KEY = process.env.NOTION_KEY;
  const DATABASE_ID = process.env.DB_ID;

  if (!NOTION_KEY || !DATABASE_ID) {
    return res.status(500).json({ error: "Chưa cài NOTION_KEY hoặc DB_ID" });
  }

  try {
    const response = await fetch(
      `https://api.notion.com/v1/databases/${DATABASE_ID}/query`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${NOTION_KEY}`,
          "Notion-Version": "2022-06-28",
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    // Chuyển dữ liệu Notion thành dạng { word, meaning }
    const vocab = data.results.map(p => ({
      word: p.properties.Name.title[0]?.plain_text || "",
      meaning: p.properties.Meaning.rich_text[0]?.plain_text || ""
    }));

    res.status(200).json(vocab);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi gọi Notion API" });
  }
}
  
