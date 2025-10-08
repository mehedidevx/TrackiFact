
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");


const app = express();
const port = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.ynozyvs.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});


async function run() {
  try {
    // await client.connect();
    const db = client.db("artifactsDB");
    const artifactCollection = db.collection("artifacts");
    const likedCollection = db.collection("likedArtifacts");

    app.get("/", (req, res) => {
      res.send("Artifacts server is running.");
    });

    app.get("/artifacts", async (req, res) => {
      const search = req.query.search || "";
      const query = search ? { name: { $regex: search, $options: "i" } } : {};
      try {
        const result = await artifactCollection.find(query).toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching artifacts:", error);
        res.status(500).send({ error: "Server Error" });
      }
    });

    app.get("/artifacts/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await artifactCollection.findOne(query);
      res.send(result);
    });

    app.post("/artifacts", async (req, res) => {
      const newArtifact = req.body;
      
      const result = await artifactCollection.insertOne(newArtifact);
      console.log(result);
      res.send(result);
    });

    app.put("/artifacts/:id", async (req, res) => {
      const id = req.params.id;
      const updatedArtifact = req.body;
      const result = await artifactCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updatedArtifact },
        { upsert: true }
      );
      res.send(result);
    });

    app.delete("/artifacts/:id", async (req, res) => {
      const id = req.params.id;

      const result = await artifactCollection.deleteOne({
        _id: new ObjectId(id),
      });
      res.send(result);
    });

    app.patch("/artifacts/:id/like", async (req, res) => {
      const artifactId = req.params.id;

      try {
        const filter = { _id: new ObjectId(artifactId) };
        const update = { $inc: { likeCount: 1 } }; // 🔼 increment likeCount by 1

        const result = await artifactCollection.updateOne(filter, update);

        if (result.modifiedCount > 0) {
          res.send({ success: true, message: "Like count updated." });
        } else {
          res
            .status(404)
            .send({ success: false, message: "Artifact not found." });
        }
      } catch (error) {
        console.error("Like update error:", error);
        res
          .status(500)
          .send({ success: false, message: "Internal server error." });
      }
    });

    app.post("/likedArtifacts", async (req, res) => {
      const { userEmail, artifactId } = req.body;

      // Check for duplicate like
      const alreadyLiked = await likedCollection.findOne({
        userEmail,
        artifactId,
      });

      if (alreadyLiked) {
        return res.status(400).send({ message: "Already liked" });
      }

      // Save full like data
      const likeData = {
        ...req.body,
        likedAt: new Date(),
      };

      const likeResult = await likedCollection.insertOne(likeData);

      // Increment like count
      await artifactCollection.updateOne(
        { _id: new ObjectId(artifactId) },
        { $inc: { likeCount: 1 } }
      );

      res.send({ insertedId: likeResult.insertedId });
    });

    app.delete("/likedArtifacts/:artifactId", async (req, res) => {
      const artifactId = req.params.artifactId;
      const userEmail = req.query.userEmail;

      try {
        const result = await likedCollection.deleteOne({
          artifactId,
          userEmail,
        });

        res.send(result);
      } catch (error) {
        console.error("Dislike delete error:", error);
        res.status(500).send({ success: false, message: "Server error" });
      }
    });

    app.patch("/artifacts/:id/unlike", async (req, res) => {
      const artifactId = req.params.id;

      try {
        const filter = { _id: new ObjectId(artifactId) };
        const update = { $inc: { likeCount: -1 } };  

        const result = await artifactCollection.updateOne(filter, update);

        if (result.modifiedCount > 0) {
          res.send({ success: true, message: "Like count decreased." });
        } else {
          res
            .status(404)
            .send({ success: false, message: "Artifact not found." });
        }
      } catch (error) {
        console.error("Unlike error:", error);
        res.status(500).send({ success: false, message: "Server error." });
      }
    });

    app.get("/likedArtifacts", async (req, res) => {
      const { userEmail } = req.query;
      if (!userEmail)
        return res.status(400).send({ message: "Missing userEmail" });

      const liked = await likedCollection.find({ userEmail }).toArray();
      const artifactIds = liked.map((item) => new ObjectId(item.artifactId));
      const artifacts = await artifactCollection
        .find({ _id: { $in: artifactIds } })
        .toArray();

      const artifactMap = {};
      artifacts.forEach((a) => {
        artifactMap[a._id.toString()] = a;
      });

      const merged = liked.map((item) => {
        const artifact = artifactMap[item.artifactId] || {};
        return { ...item, ...artifact };
      });

      res.send(merged);
    });

    app.get("/is-liked", async (req, res) => {
      const { userEmail, artifactId } = req.query;
      if (!userEmail || !artifactId)
        return res.status(400).send({ liked: false });

      const liked = await likedCollection.findOne({ userEmail, artifactId });
      res.send({ liked: !!liked });
    });

    await client.db("admin").command({ ping: 1 });
    console.log("MongoDB connection successful.");
  } finally {
  }
}

run().catch(console.dir);

// --- Start Server ---
app.listen(port, () => {
  console.log(` Server running on port ${port}`);
});
