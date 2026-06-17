import incomeModel from "../models/incomeModel.js"

// to add income

export async function addincome(req, res) {
    const userId = req.user._id;
    const { description, amount, category,  date } = req.body;

    if(!description || !amount || !category || !date) {
        res.status(400).json({
            success: false,
            message: "all fields are required",
        })
    }

    try {
        const incomeDoc = await incomeModel.create({
            description,
            amount,
            category,
            date: new Date(date),
            userId,
        })

        res.json({
            sucess: true,
            meassage: "income added successflly",
        })

    } catch(err) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

// to get all income documents

export async function getAllIncome(req, res) {
    const userId = req.user._Id;

    try {
        const incomes = await incomeModel.find({userId});

        res.json({
            incomes
        })

    } catch(err) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

// to update income document

export async function updateIncome(req, res) {
    const userId = req.user._id;
    const {id} = req.params;
    const {description, amount} = req.body;

    try {
        const updatedIncome = await incomeModel.findOneAndUpdate(
            { _id: id, userId },
            { description, amount },
            { new: true },
        )

        if(!updatedIncome) {
            res.status(400).json({
                success: false,
                message: "Income not found",
            })
        }

        res.json({
            success: true,
            message: "Income updated succesfully",
        })

    } catch(err) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            data: updatedIncome,
        })
    } 
}

// to delete income document

export async function deleteIncome(req, res) {
    const userid = req.user.Id;
    const {id} = req.params;

    try {
        const deletedIncome = await incomeModel.findByIdAndDelete({_id: id});

        if(!deletedIncome) {
            res.status(400).json({
                success: false,
                message: "Income not found",
            })
        }

        res.json({
            success: true,
            message: "income deleted successfully",
        })
        
    } catch(err) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
            data: updatedIncome,
        })
    }
}

// to get Income overview

export async function getIncomeOverview(req, res) {
    res.send(req.query);
}