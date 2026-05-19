const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/create", (req, res) => {

  const { comment, user_id, post_id } = req.body;

  const sql =
    "INSERT INTO comments(comment, user_id, post_id) VALUES (?, ?, ?)";

  db.query(
    sql,
    [comment, user_id, post_id],
    (err, result) => {

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        message: "Comment Added"
      });

    }
  );

});

router.get("/:postId", (req, res) => {

  const postId = req.params.postId;

  const sql = `
    SELECT comments.*, users.username
    FROM comments
    JOIN users ON comments.user_id = users.id
    WHERE post_id=?
    ORDER BY comments.created_at DESC
  `;

  db.query(sql, [postId], (err, result) => {

    if(err){
      return res.status(500).json(err);
    }

    res.json(result);

  });

});

module.exports = router;