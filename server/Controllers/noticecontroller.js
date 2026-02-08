const Notice = require("../Models/noticemodel");

exports.addNotice = async (req, res) => {
  try {
    const { title, desc, department, isImportant } = req.body;

    const notice = await Notice.create({
      title,
      desc,
      department,
      isImportant,
    });

    res.status(201).json({
      success: true,
      message: "Notice added successfully",
      notice,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });

    res.status(200).json(notices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getImportantNotices = async (req, res) => {
  try {
    const notices = await Notice.find({ isImportant: true })
      .sort({ createdAt: -1 });

    res.status(200).json(notices);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch important notices" });
  }
};


exports.updateNotice = async (req, res) => {
  try {
    const updatedNotice = await Notice.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Notice updated",
      updatedNotice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteNotice = async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Notice deleted",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



exports.getDepartmentNotices = async (req, res) => {
  try {
    const { department } = req.params;

    const notices = await Notice.find({ department })
      .sort({ createdAt: -1 });

    res.status(200).json(notices); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch department notices" });
  }
};
