const postModel = require("../models/postSchema");

exports.createPost = async (req, res) => {
    try {
        const { title, content, tags, topics, coverImage, contentHTML } = req.body;
        const userId = req.user.id;

        if (!title || !content || !topics || !coverImage || !contentHTML) {
            return res.status(400).json({
                success: false,
                message: "Title, content, topic, and cover image are required",
            });
        }

        const newPost = await postModel.create({
            title,
            content,
            contentHTML,
            tags,
            topics,
            coverImage,
            author: userId,
        });

        res.status(201).json({ success: true, post: newPost });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.getMyPost = async (req, res) => {
    try {
        const userId = req.user.id;
        const posts = await postModel.find({ author: userId }).sort({ createdAt: -1 });

        if (!posts || posts.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No posts found for this user.",
                posts: [],
            });
        }

        res.status(200).json({
            success: true,
            count: posts.length,
            posts,
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.allPost = async (req, res) => {
    try {
        const allPosts = await postModel.find()
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        if (!allPosts.length) {
            return res.status(404).json({ message: "No posts found" });
        }

        res.status(200).json(allPosts);

    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
}
