import { useUserStore } from '~~/stores/user'

export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore()
   
    if (!userStore.id) {
        return navigateTo('/login')
    }
})


// import { useUserStore } from '~~/stores/user'


// export default function () {
//   const userStore = useUserStore()
//   const { isLoggedIn } = storeToRefs(userStore);
//  console.log(isLoggedIn)
//     if (isLoggedIn) {
//       redirect('/login')
//     }
 
// }
