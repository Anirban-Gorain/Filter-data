const cors = require("cors");
const express = require("express");
const db = require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());

// GET /filter?category=Menswear&branch=Kolkata&suppliers=Nike&article_no=123

app.get("/filter", async (req, res) => {
  try {
    const { category, branch, suppliers, article_no } = req.query;

    let sql = `
      SELECT 
        CategoryShortName AS category,
        \`Branch Filter\` AS branch,
        \`Supplier Filter\` AS suppliers,
        ArticleNo AS article_no,
        SUM(NetSlsCostValue) AS total_cost,
        SUM(NetAmount) AS total_amount,
        SUM(NetSlsQty) AS total_qty
      FROM \`data-mb(sheet1)\`
      WHERE 1 = 1
    `;

    const values = [];

    // Add filters if provided
    if (category) {
      sql += " AND CategoryShortName = ?";
      values.push(category);
    }
    if (branch) {
      sql += " AND `Branch Filter` = ?";
      values.push(branch);
    }
    if (suppliers) {
      sql += " AND `Supplier Filter` = ?";
      values.push(suppliers);
    }
    if (article_no) {
      sql += " AND ArticleNo = ?";
      values.push(article_no);
    }

    // Grouping
    sql += `
      GROUP BY 
        CategoryShortName, \`Branch Filter\`, \`Supplier Filter\`, ArticleNo
    `;

    const [rows] = await db.query(sql, values);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/filters/options", async (req, res) => {
  try {
    const queries = {
      categories:
        "SELECT DISTINCT `Category Filter` AS value FROM `data-mb(sheet1)`",
      branches:
        "SELECT DISTINCT `Branch Filter` AS value FROM `data-mb(sheet1)`",
      suppliers:
        "SELECT DISTINCT `Supplier Filter` AS value FROM `data-mb(sheet1)`",
      article_nos:
        "SELECT DISTINCT `ArticleNo` AS value FROM `data-mb(sheet1)`",
    };

    const results = {};

    for (const key in queries) {
      const [rows] = await db.query(queries[key]);
      results[key] = rows.map((row) => row.value);
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
