// השף: Cloudflare Worker שיודע באילו מנות יש אגוזים.
// דוגמה לשאלה: https://<worker-url>/?dish=1

const DISHES = {
  1: { dish: "עוגת שוקולד", nuts: true, answer: "כן, יש בה אגוזי לוז" },
  2: { dish: "מרק עגבניות", nuts: false, answer: "לא, אין בו אגוזים" },
  3: { dish: "פסטה פסטו", nuts: true, answer: "כן, הפסטו שלנו עם אגוזי מלך" },
};

const HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  // מרשה לאתר שלנו, שיושב בכתובת אחרת, לקרוא את התשובה
  "Access-Control-Allow-Origin": "*",
};

export default {
  async fetch(request) {
    const id = new URL(request.url).searchParams.get("dish");
    const found = Object.hasOwn(DISHES, id) ? DISHES[id] : null;

    if (!found) {
      return new Response(
        JSON.stringify({ error: "אין מנה כזאת בתפריט. נסו 1, 2 או 3" }),
        { status: 404, headers: HEADERS }
      );
    }
    return new Response(JSON.stringify(found), { headers: HEADERS });
  },
};
