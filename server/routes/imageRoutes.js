const express = require("express");

const router = express.Router();

router.post(
  "/generate-image",
  async (req, res) => {

    try {

      const {
        prompt
      } = req.body;

      if (!prompt) {

        return res.send({
          success: false,
          message: "Prompt requerido"
        });
      }

      return res.send({

        success: true,

        image:
          "https://placehold.co/1024x1024/png?text=SyntaxIA"
      });

    } catch (error) {

      console.error(error);

      return res.status(500).send({

        success: false,

        error: error.message
      });
    }
  }
);

module.exports = router;