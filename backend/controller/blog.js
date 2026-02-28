const Blog = require("../models/blog");

exports.addBlog = async (req, res) => {
    try {
        const blog = new Blog({
            title: req.body.title,
            description: req.body.description,
            image: req.file?.filename,
            userId: req.id
        });

        await blog.save();
        res.json(blog);
    } catch (error) {
        res.status(500).send({ err: error })
    }
}

exports.getAllBlog = async (req, res) => {
    try {
        const blogs = await Blog.find({ userId: req.id });
        res.status(200).send({ msg: "bloglist", data: blogs })
    } catch (error) {
        res.status(500).send({ err: error })
    }
}

exports.EditBlog = async (req, res) => {
    try {
        const updateData = {
            title: req.body.title,
            description: req.body.description
        };

        if (req.file) {
            updateData.image = req.file.filename;
        }
        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            updateData,
        );

        res.json({ msg: "Updated" });
    } catch (error) {
        res.status(500).send({ err: error })
    }
}

exports.deleteBlog = async (req, res) => {
    try {
        await Blog.findByIdAndDelete(req.params.id);
        res.json({ msg: "Deleted" });
    } catch (error) {
        res.status(500).send({ err: error })
    }
}

exports.commentBlog = async (req, res) => {
    try {
        const blogId = req.params.id;
        const { userName, message } = req.body;
        const blog = await Blog.findById(blogId);
        if (!blog) {
            return res.status(404).json({ msg: "Blog not found" });
        }
        blog.comments.push({
            userName,
            message
        });

        await blog.save();

        res.status(200).json({
            msg: "Comment added successfully",
            comments: blog.comments
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.commentReplyBlog = async (req, res) => {
    try {
        const { blogid, commentId } = req.params;
        const { userName, message } = req.body;
        const blog = await Blog.findById(blogid);
        if (!blog) {
            return res.status(404).json({ msg: "Blog not found" });
        }
        const comment = blog.comments.id(commentId);
        if (!comment) {
            return res.status(404).json({ msg: "Comment not found" });
        }
        comment.replies.push({
            userName,
            message
        });

        // 5️⃣ Save Blog
        await blog.save();
        res.status(200).json({
            msg: "Reply added successfully",
            replies: comment.replies
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}