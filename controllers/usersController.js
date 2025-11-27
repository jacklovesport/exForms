const usersStorage = require('../storages/usersStorage')
const { body, validationResult, matchedData } = require('express-validator')

exports.userListGet = (req, res) => {
    res.render('index', {
        title: 'User list',
        users: usersStorage.getUsers()
    })
}

exports.usersCreateGet = (req, res) => {
    res.render('createUser', {
        title: 'Create user'
    })
}

exports.searchUser = (req, res) => {
    res.render('search', {
        title: 'Search results',
        users: usersStorage.findUser(req.query.firstName)
    })
}

const alphaErr = 'must only contain letters.'
const lengthErr = 'must be a number between 1 and 10 characters.'

const validateUser = [
    body('firstName').trim()
    .isAlpha().withMessage(`First name ${alphaErr}`)
    .isLength({ min: 1, max: 10}).withMessage(`First name ${lengthErr} `),
   body('lastName').trim()
   .isAlpha().withMessage(`First name ${alphaErr}`)
   .isLength({ min: 1, max: 10}).withMessage(`Last name ${lengthErr}`),
   body('email').trim()
   .isEmail().withMessage('Must be valid email.'),
   body('age').trim()
   .isInt({min: 18, max: 120}).withMessage('Must be between 18 and 120.'),
   body('bio').optional()
  .isString().withMessage('Bio must be text only!')

]

exports.usersCreatePost = [
    validateUser, 
    (req, res) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()){
            return res.status(400).render('createUser', {
                title: 'Create user',
                errors: errors.array(),
            })
        }
        const { firstName, lastName, email, age, bio} = matchedData(req)
        usersStorage.addUser({ firstName, lastName, email, age, bio})
        res.redirect('/')
    }
]

exports.usersUpdateGet = (req, res) => {
  const user = usersStorage.getUser(req.params.id);
  res.render("updateUser", {
    title: "Update user",
    user: user,
  });
};

exports.usersUpdatePost = [
    validateUser, 
    (req, res) => {
        const user = usersStorage.getUser(req.params.id)
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).render('updateUser', {
                title: 'Update user',
                user: user,
                errors: errors.array(),
            })
        }
        const { firstName, lastName, email, age, bio} = matchedData(req)
        usersStorage.updateUser(req.params.id, { firstName, lastName, email, age, bio})
        res.redirect('/')

    }
]

exports.usersDeletePost = (req, res) => {
  usersStorage.deleteUser(req.params.id);
  res.redirect("/");
};

