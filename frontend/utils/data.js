import axios from "axios";

// Server
export var BaseURL = 'http://localhost:8088/api';

export var AssetURL = 'http://localhost:8088/';

// export var MediaURL = 'http://localhost/intellismartNew/'


export const getAllPages = async (token) => {
  return (await axios.get(BaseURL + "/listpages",{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

//Get Single Page

export const getSinglePage = async (token,id) => {
  return (await axios.get(BaseURL + "/page/"+id,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};


export const getSinglePageWithPageName = async (name) => {
  return (await axios.get(BaseURL + "/published/"+name,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json"
    },
  })).data;
};

export const getSinglePageWithHomeFlag = async () => {
  return (await axios.get(BaseURL + "/published/home",{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json"
    },
  })).data;
};



// Add Page

export const AddPage = async (token,payload) => {
  return (await axios.post(BaseURL + "/addpage", payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};


// Edit Page
export const EditPage = async (token,payload) => {
  return (await axios.post(BaseURL + "/editpage", payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    }})).data;
};

// saveContactForm
export const saveContactForm = async (payload) => {
  return (await axios.post(BaseURL + "/savecontactform", payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    }})).data;
};

// Login 
export const Login = async (payload) => {
  return (await axios.post(BaseURL + "/login", payload)).data;
};

// Register 
export const Register = async (payload) => {
  return (await axios.post(BaseURL + "/register", payload)).data;
};

// Single user 
export const SingleUser = async (id,token) => {
  return (await axios.get(BaseURL + `/getUser/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// All user 
export const AllUser = async (token) => {
  return (await axios.get(BaseURL + `/getUsers`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// Active & Inactive user 
export const UserStatusChange = async (id,token,statuss) => {
  return (await axios.get(BaseURL + `/inActiveUser/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
      status:statuss,
    },
  })).data;
};

// Update user 
export const UpdateUser = async (token,payload) => {
  return (await axios.post(BaseURL + `/editUser`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// Get all Role with active status
export const Roles = async (token) => {
  return (await axios.get(BaseURL + `/getRolesWithStatus`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// Get all Role 
export const AllRoles = async (token) => {
  return (await axios.get(BaseURL + `/getRoles`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// Get single Role 
export const SingleRoles = async (id,token) => {
  return (await axios.get(BaseURL + `/getRole/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// crea user 
export const CreateRole = async (token,payload) => {
  return (await axios.post(BaseURL + `/create_role`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// Active & Inactive role 
export const RoleStatusChange = async (id,token,statuss) => {
  return (await axios.get(BaseURL + `/inActiveRole/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
      status:statuss,
    },
  })).data;
};

// Get all module 
export const AllModules = async (token) => {
  return (await axios.get(BaseURL + `/getModules`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// create module 
export const CreatePermission = async (token,payload) => {
  return (await axios.post(BaseURL + `/create_permission`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// Get single permission 
export const SinglePermission = async (id,token) => {
  return (await axios.get(BaseURL + `/getPermission/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// Get single permission with module id
export const SinglePermissionWithRoleId = async (id,token) => {
  return (await axios.get(BaseURL + `/getPermissionsWithRoleId/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// Get single module 
export const SingleModule = async (id,token) => {
  return (await axios.get(BaseURL + `/getModule/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// Update permission 
export const UpdatePermission = async (token,payload) => {
  return (await axios.post(BaseURL + `/editPermission`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// All assets 
export const AllAssets = async (token) => {
  return (await axios.get(BaseURL + `/getFiles`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// All assets 
export const SingleAsset = async (token,id) => {
  return (await axios.get(BaseURL + `/getFile/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

export const UplodFile = async (token,payload) => {
  return (await axios.post(BaseURL + `/upload`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// All categories 
export const AllCategories= async (token) => {
  return (await axios.get(BaseURL + `/getCategories`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

export const CreateCategories = async (token,payload) => {
  return (await axios.post(BaseURL + `/create_category`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// single categories 
export const SingleCategory= async (token,id) => {
  return (await axios.get(BaseURL + `/getCategory/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};
// update category
export const UpdateCategory = async (token,payload) => {
  return (await axios.post(BaseURL + `/editCategory`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};


// All events 
export const AllEvents= async (token) => {
  return (await axios.get(BaseURL + `/getEvents`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// create event
export const CreateEvents = async (token,payload) => {
  return (await axios.post(BaseURL + `/create_event`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// single event 
export const SingleEvent = async (token,id) => {
  return (await axios.get(BaseURL + `/getEvent/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};
// edit event
export const EditEvents = async (token,payload) => {
  return (await axios.post(BaseURL + `/editEvent`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// All events 
export const AllBlogs= async (token) => {
  return (await axios.get(BaseURL + `/getBlogs`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// create blog
export const CreateBlogs = async (token,payload) => {
  return (await axios.post(BaseURL + `/create_blog`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// single blog 
export const SingleBlog = async (token,id) => {
  return (await axios.get(BaseURL + `/getBlog/${id}`,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};

// edit blog
export const EditBlog = async (token,payload) => {
  return (await axios.post(BaseURL + `/editBlog`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization:token,
    },
  })).data;
};