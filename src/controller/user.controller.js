import User from "../model/user.model.js";
import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHalder from "../utils/asyncHandler.js";

const createEmployees = asyncHalder(async (req, res) => {
  const { fullName, email, employeesId, department, salary } = req.body;
  console.log(fullName, email, employeesId, department, salary);

  if (!fullName || !email || !employeesId || !department || !salary) {
    throw new ApiError(400, "all filed are requered ");
  }

  const existentEmplooye = await User.findOne({ email });
  if (existentEmplooye) {
    throw new ApiError(400, "user is already ragister ");
  }

  const user = await User.create({
    fullName,
    email,
    employeesId,
    department,
    salary,
  });

  const createEmploye = await User.findById(user._id);
  //   .select(
  //     "-password  -refreshToken"
  //   );

  if (!createEmploye) {
    throw new ApiError(
      400,
      "somthing went wrong  while create employee than user "
    );
  }

  res
    .status(201)
    .json(new ApiResponse(201, createEmploye, " employe create SuccessFully"));
});

const getEmployees = asyncHalder(async (req, res) => {
  // const{email } = req.body

  //  if(!email)
  //  {
  //   throw new ApiError(400,"employee not found ")
  //  }

  const employee = await User.find({});

  if (!employee) {
    throw new ApiError(400, "founding error");
  }

  res.status(200).json(new ApiResponse(200, employee, "all employee"));
});

const employeeGetByID = asyncHalder(async (req, res) => {
  const { id } = req.params;   // URL se ID lena

    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json( new ApiResponse(200,employee,"employe get"));
});

const deleteEmployee = asyncHalder(async (req, res) => {
    const { id } = req.params;   // URL se employee ID

    const deletedEmployee = await Employee.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json( new ApiResponse(200,deletedEmployee ,"employe delete"))
     
});

const updateEmployee = asyncHalder(async ()=>{
  const { id } = req.params;     
    const updateData = req.body; 

    const updatedEmployee = await User.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true } 
    );

    if (!updatedEmployee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json( new ApiResponse(200,updatedEmployee,"update user"))
     
    });


// const userLogin = asyncHalder(async (req, res) => {
//   const { email, password } = req.body;

//   if (!email) {
//     throw new ApiError(400, "email is requred");
//   }

//   const user = await User.findOne({ email });

//   if (!user) {
//     throw new ApiError(400, "user is not found ");
//   }

//   if (email !== user.email) {
//     throw new ApiError(400, "email is invalid ");
//   }

//   const isValidpassword = await user.isPasswordCorrect(password);

//   if (!isValidpassword) {
//     throw new ApiError(400, "password is does not match");
//   }

//   const { refreshToken, accessToken } = genrateAccessTokenAndRefreshToken(
//     user._id
//   );

//   const logedUser = await User.findById(user._id).select(
//     "-password -refreshToken"
//   );

//   if (!logedUser) {
//     throw new ApiError(500, "logedUser faild ");
//   }
//   const options = {
//     httpOnly: true,
//     secure: true,
//   };
//   res
//     .status(200)
//     .cookie("refreshToken", refreshToken, options)
//     .cookie("accessToken", accessToken, options)
//     .json(new ApiResponse(200, logedUser, "user login successfully "));
// });

export { createEmployees, getEmployees, deleteEmployee, employeeGetByID  , updateEmployee};
