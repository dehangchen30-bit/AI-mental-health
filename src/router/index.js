import { createRouter, createWebHistory } from "vue-router";

// 后台路由
const backendRoutes = [
  {
    path: "/back",
    redirect: "/back/dashboard",
    component: () => import("@/components/BackendLayout.vue"),
    children: [
      {
        path: "dashboard",
        component: () => import("@/views/dashboard.vue"),
        meta: {
          title: "数据分析",
          icon: "PieChart",
        },
      },
      {
        path: "knowledge",
        component: () => import("@/views/knowledge.vue"),
        meta: {
          title: "知识文章",
          icon: "ChatLineSquare",
        },
      },
      {
        path: "consultations",
        component: () => import("@/views/consultations.vue"),
        meta: {
          title: "咨询记录",
          icon: "Message",
        },
      },
      {
        path: "emotional",
        component: () => import("@/views/emotional.vue"),
        meta: {
          title: "情绪日志",
          icon: "User",
        },
      },
    ],
  },
  {
    path: "/auth",
    component: () => import("@/components/AuthLayout.vue"),
    children: [
      {
        path: "login",
        component: () => import("@/views/login.vue"),
        meta: {
          title: "登录",
        },
      },
      {
        path: "register",
        component: () => import("@/views/register.vue"),
        meta: {
          title: "注册",
        },
      },
    ],
  },
];

// 前台路由
const frontRoutes = [
  {
    path: "/",
    component: () => import("@/components/FrontendLayout.vue"),
    children: [
      {
        path: "",
        component: () => import("@/views/home.vue"),
      },
      {
        path: "consultation",
        component: () => import("@/views/consultation.vue"),
      },
      {
        path: "emotion-diary",
        component: () => import("@/views/emotionDiary.vue"),
      },
      {
        path: "knowledge",
        component: () => import("@/views/frontendKnowledge.vue"),
      },
      {
        path: "knowledge/article/:id",
        component: () => import("@/views/articleDetail.vue"),
        props: true,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: [...backendRoutes, ...frontRoutes],
});

// 路由前置守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      // 获取userInfo并添加空值检查
      const userInfoStr = localStorage.getItem("userInfo");
      if (userInfoStr) {
        const userInfo = JSON.parse(userInfoStr);
        // 后台登录
        if (userInfo.userType === 2) {
          if (to.path.startsWith("/back")) {
            next();
          } else {
            next("/back/dashboard");
          }
        }
        // 前台登录
        else if (userInfo.userType === 1) {
          // 用户端账户只能访问前台路由
          if (to.path.startsWith("/back") || to.path.startsWith("/auth")) {
            next("/consultation");
          } else if (to.path === "/") {
            // 访问根路径时重定向到AI咨询页
            next("/consultation");
          } else {
            next();
          }
        }
      } else {
        // 如果没有userInfo，清除token并跳转到登录页
        localStorage.removeItem("token");
        localStorage.removeItem("userInfo");
        next("/auth/login");
      }
    } catch (error) {
      console.error("解析userInfo失败:", error);
      // 解析失败时，清除token并跳转到登录页
      localStorage.removeItem("token");
      localStorage.removeItem("userInfo");
      next("/auth/login");
    }
  } else {
    // 没有 token 访问后台页面或根路径，跳转登录页
    if (to.path.startsWith("/back") || to.path === "/") {
      next("/auth/login");
    } else {
      next();
    }
  }
});
export default router;
