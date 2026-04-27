<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { login } from "@/api/login";
import { ElMessage } from "element-plus";
import { Back } from "@element-plus/icons-vue";

const formData = ref({
  username: "",
  password: "",
});
const ruleFormRef = ref();
const router = useRouter();

// 返回首页
const goToHome = () => {
  router.push("/");
};

// 登录
const submitForm = async (formRef) => {
  if (!formRef) {
    return;
  }
  await formRef.validate((valid) => {
    if (valid) {
      login(formData.value).then((data) => {
        // 判断token是否存在
        if (!data.token) {
          ElMessage.error("登录失败");
          return;
        }
        // 登录成功，保存token和用户信息
        localStorage.setItem("token", data.token);
        localStorage.setItem("userInfo", JSON.stringify(data.userInfo));

        // 跳转到AI咨询页
        if (data.userInfo.userType === 2) {
          router.push("/back/dashboard");
          ElMessage.success("登录成功");
        } else {
          router.push("/consultation");
        }
      });
    }
  });
};

const rules = ref({
  username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
});
</script>
<template>
  <div class="container">
    <div class="title">
      <!-- <div class="back-home" @click="goToHome">
        <el-icon>
          <Back />
        </el-icon>
        <span>返回首页</span>
      </div> -->
      <div class="title-text">
        <h2>登录您的账户</h2>
        <p>输入您的登录信息</p>
      </div>
    </div>
    <div class="form-container">
      <el-form
        ref="ruleFormRef"
        :model="formData"
        :rules="rules"
        label-position="top"
      >
        <el-form-item label="用户名或邮箱" prop="username">
          <el-input
            v-model="formData.username"
            size="large"
            placeholder="请输入用户名"
          />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="formData.password"
            size="large"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>
        <el-form-item>
          <el-button
            class="btn"
            size="large"
            type="primary"
            @click="submitForm(ruleFormRef)"
            style="background-color: #fff; color: #000; border-color: #f8ce8c"
            >登录</el-button
          >
        </el-form-item>
        <div class="footer">
          <p>没有账户？<router-link to="/auth/register">去注册</router-link></p>
        </div>
      </el-form>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.container {
  width: 384px;

  .title {
    .back-home {
      margin-bottom: 60px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: color 0.3s ease;

      &:hover {
        color: rgb(49, 99, 132);
      }
    }

    .title-text {
      text-align: center;

      h2 {
        font-size: 36px;
        margin-bottom: 10px;
      }

      p {
        font-size: 18px;
        color: #6b7280;
      }
    }
  }

  .form-container {
    margin-top: 30px;

    .btn {
      margin-top: 40px;
      width: 100%;
    }

    .footer {
      text-align: center;
      padding: 30px;

      p {
        font-size: 14px;
        line-height: 20px;
      }
    }
  }
}

@media (max-width: 768px) {
  .container {
    width: 100%;
    max-width: 384px;
    padding: 0 20px;

    .title {
      .back-home {
        margin-bottom: 40px;
      }

      .title-text {
        h2 {
          font-size: 28px;
        }

        p {
          font-size: 16px;
        }
      }
    }
  }
}
</style>
