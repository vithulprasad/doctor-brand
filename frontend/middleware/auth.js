export default defineNuxtRouteMiddleware(async (to, from, next) => {
  if (process.client) {
    let token = localStorage?.getItem("token");
    let id = localStorage?.getItem("role_id");
    if (id && token) {
      let user = await SinglePermissionWithRoleId(id, token);
      var flag = false;
      for(var x in user.data){
        var each = user.data[x];
        let module = await SingleModule(each.module_id, token);
        let module_name = module.data.module_name;
       console.log(module_name)
       if (to.path === "/" && module_name === "dashboard") {
       console.log("dash")
      //  return next()
       navigateTo('/dashboard')
       }
       else if (to.path === "/admin/pages" && module_name === "pages") {
        console.log("page")
        navigateTo('/page')
       }
       else {
        navigateTo('/login')
      }
        // if((each.read_permission == true || each.write_permission == true) || (each.read_permission == true && each.write_permission == true)){
          // if (to.path === "/" && module_name === "dashboard") {
          //   flag = true;
          //   return false;
          // }
          // if (to.path === "/admin/users" && module_name === "users") {
          //   flag = true;
          //   return false;
          // }
        // }
      }
      // if(!flag){
      //   localStorage.removeItem("token");
      //   localStorage.removeItem("id");
      //   localStorage.removeItem("role_id");
      //   localStorage.removeItem("user_name");
      //   localStorage.removeItem("role_name");
      //   localStorage.removeItem("isLoggedIn");
      //   navigateTo("/admin/login");
      //   return;
      // }
    }
  }
});
