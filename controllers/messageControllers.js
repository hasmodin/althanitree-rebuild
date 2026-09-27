import Message from "../models/Message.js";
import Figure from "../models/Figure.js";
import { uploadToGCS } from "../helper/helper.js";

// for admin
export const getAllMessage = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = 10;
    const offset = (page - 1) * limit;

    const { count, rows: messages } = await Message.findAndCountAll({
      limit,
      offset,
      order: [["createdAt", "DESC"]],
      include: [{ model: Figure, attributes: ["full_name"] }],
    });
    // console.log(count);
    const totalPages = Math.ceil(count / limit);
    const hasMore = page < totalPages;

    res.render("messages/index", {
      messages,
      currentPage: page,
      totalMessage: count,
      hasMore,
      currentStatus: "",
    });
  } catch (error) {
    req.flash("errMsg", "Failed to retrieve messages.");
    res.redirect("/admin/messages");
  }
};

export const createMessage = async(req, res) => {
  // console.log("---> HITS MESSAGE CREATE ROUTE <--" )
  // console.log(req.body);
  // console.log(req.file);
  const {buffer, mimetype, originalname } = req.file;
  const photoUrl = uploadToGCS(buffer, mimetype, originalname)
try {
  const message = await Figure.create({
    ...req.body,
    photo: photoUrl ? photoUrl : "",
    fid: req.params.id
  })
  // console.log(message);
  req.flash("successMsg", "Message sent.");
 return  res.redirect(`/${req.params.id}`)
} catch (error) {
  req.flash("errMsg", error.message);
  return res.redirect(`/${req.params.id}`)
}
 
  
}

export const getEditForm = async (req, res) => {
  try {
    const message = await Message.findByPk(req.params.id);
    if (!message) {
      req.flash("errMsg", "Message not found.");
      return res.redirect("/admin/messages");
    }
    res.render("messages/edit.ejs", { message });
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/messages");
  }
};

export const updateMessage = async (req, res) => {
  try {
    const message = await Message.findByPk(req.params.id);
    // console.log(message.message);
    if (!message) {
      req.flash("errMsg", "Message not found.");
      return res.redirect("/admin/messages");
    }
    if (!req.body) {
      return res.redirect(`/admin/messages/${req.params.id}/edit`);
    }
    message.set({
      name: req.body?.name,
      email: req.body?.email,
      subject: req.body?.subject,
      message: req.body?.message,
    });
    await message.save();
    req.flash("successMsg", "Message updated successfully!");
    return res.redirect("/admin/messages");
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect(`/admin/messages/${req.params.id}/edit`);
  }
};


export const deleteMessage = async(req, res) => {
  try {
    const message = await Figure.findByPk(req.params.id)
    if(!message) {
      req.flash("errMsg", "Message not found!");
      return res.redirect("/admin/messages")
    }
   await message.destroy();
   req.flash("successMsg", "Message deleted successfully!");
   return res.redirect("/admin/messages")

  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/messages")
  }
}

export const getMessagesByStatus = async (req, res) => {
  //   console.log("---> HITS ROUTE <---");
  try {
    const statusName = req.params.status;
    // console.log(statusName);

    const messages = await Message.findAll({
      where: { status: statusName },
      order: [["createdAt", "DESC"]],
      include: [{ model: Figure, attributes: ["full_name"] }],
    });
    res.render("messages/index", {
      messages,
      currentStatus: statusName,
      hasMore: "",
    });
  } catch (error) {
    req.flash("errMsg", error.message);
    res.redirect("/admin/messages");
  }
};
