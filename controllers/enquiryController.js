import Enquiry from "../models/Enquiry.js";

export const createEnquiry = async (req, res) => {
  try {
    const { name, email, phone, course, message } = req.body;

    if (!name || !email || !phone || !course) {
      return res
        .status(400)
        .json({ message: "Name, email, phone and course are required" });
    }

    const newEnquiry = new Enquiry({ name, email, phone, course, message });

    await newEnquiry.save();

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      enquiry: newEnquiry,
    });
  } catch (error) {
    console.error("Create Enquiry Error", error);
    res.status(500).json({
      message: "Server error while submitting enquiry.",
      error: error?.message,
    });
  }
};

export const getPublicEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({ claimedBy: null });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      enquiries,
    });
  } catch (error) {
    console.error("Get Public Enquiries Error:", error);
    res.status(500).json({
      message: "Server error while fetching public enquiries.",
      error: error?.message,
    });
  }
};

export const claimEnquiry = async (req, res) => {
    try {
        const {enquiryId} = req.params;
        const userId = req.user._id;

        const enquiry = await Enquiry.findById(enquiryId);
        if(!enquiry) {
            return res.status(404).json({message: 'Enquiry not found'});
        }

        if(enquiry.claimedBy) {
            return res.status(400).json({message: "Enquiry already claimed."})
        }

        enquiry.claimedBy = userId;
        enquiry.status = 'claimed';
        enquiry.claimedAt = new Date();

        await enquiry.save();

        res.status(200).json({
            success: true, 
            message: 'Enquiry claimed successfully!',
            enquiry
        })
    } catch (error) {
        console.log('Claim Enquiry Error:', error)
        res.status(500).json({
            message: 'Server error while claiming enquiry',
            error: error?.message
        })
    }
}

export const getMyEnquiries  = async (req, res ) => {
    try {
        const userId = req.user._id;

        const enquiries = await Enquiry.find({claimedBy: userId}).sort({updatedAt: -1}).select('-__v')

        res.status(200).json({
            success: true, 
            count: enquiries.length,
            enquiries,
        })
    } catch (error) {
        console.error("Get My Enquiries Error:", error);
        res.status(500).json({
            message: "Server error while fetching your enquiries.",
            error: error?.message,
        });
    }
}
