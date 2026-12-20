const create = (req, res) => {
    console.log(req.body)   // { name, email }
    console.log(req.files)  // uploaded files ka array

    res.status(201).json({
        message: 'User created successfully',
        count: req.files.length,
        user: {
            name: req.body.name,
            email: req.body.email,
        profilePics: req.files.map((file) => file.originalname),
        },
    })
}

module.exports = { create }