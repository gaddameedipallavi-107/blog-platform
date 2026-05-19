const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/create", (req, res) => {

  const { title, content, user_id } = req.body;

  const sql =
    "INSERT INTO posts(title, content, user_id) VALUES (?, ?, ?)";

  db.query(
    sql,
    [title, content, user_id],
    (err, result) => {

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        message: "Post Created"
      });

    }
  );

});

router.get("/", (req, res) => {

  const sql = `
    SELECT posts.*, users.username
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
  `;

  db.query(sql, (err, result) => {

    if(err){
      return res.status(500).json(err);
    }

    res.json(result);

  });

});
router.delete("/:id", (req, res) => {

  const postId = req.params.id;

  const sql = "DELETE FROM posts WHERE id=?";

  db.query(sql, [postId], (err, result) => {

    if(err){
      return res.status(500).json(err);
    }

    res.json({
      message: "Post Deleted"
    });

  });

});
router.put("/:id", (req, res) => {

  const postId = req.params.id;

  const { title, content } = req.body;

  const sql =
    "UPDATE posts SET title=?, content=? WHERE id=?";

  db.query(
    sql,
    [title, content, postId],
    (err, result) => {

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        message: "Post Updated"
      });

    }
  );

});
router.put("/:id", (req, res) => {

  const postId = req.params.id;

  const { title, content } = req.body;

  const sql =
    "UPDATE posts SET title=?, content=? WHERE id=?";

  db.query(
    sql,
    [title, content, postId],
    (err, result) => {

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        message: "Post Updated"
      });

    }
  );

});
router.put("/:id", (req, res) => {

  const postId = req.params.id;

  const { title, content } = req.body;

  const sql =
    "UPDATE posts SET title=?, content=? WHERE id=?";

  db.query(
    sql,
    [title, content, postId],
    (err, result) => {

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        message: "Post Updated"
      });

    }
  );

});
router.put("/:id", (req, res) => {

  const postId = req.params.id;

  const { title, content } = req.body;

  const sql =
    "UPDATE posts SET title=?, content=? WHERE id=?";

  db.query(
    sql,
    [title, content, postId],
    (err, result) => {

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        message: "Post Updated"
      });

    }
  );

});

module.exports = router;