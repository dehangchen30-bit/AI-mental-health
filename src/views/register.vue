<script setup>
import { reactive, ref } from "vue";
import { register } from "../api/register";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import { User, Lock, Message, Iphone } from "@element-plus/icons-vue";

const formData = reactive({
  username: "",
  email: "",
  nickname: "",
  phone: "",
  password: "",
  confirmPassword: "",
  gender: 0,
  userType: 1, // 1为普通用户
});

const rules = reactive({
  username: [
    { required: true, message: "请输入用户名", trigger: "blur" },
    { min: 3, max: 10, message: "用户名必须在3-10字符", trigger: "blur" },
  ],
  email: [{ required: true, message: "请输入邮箱", trigger: "blur" }],
  password: [
    { required: true, message: "请输入密码", trigger: "blur" },
    {
      pattern: /^\S{6,15}$/,
      message: "密码必须是6-15位的非空字符",
      trigger: "blur",
    },
  ],
  confirmPassword: [
    { required: true, message: "请确认密码", trigger: "blur" },
    {
      validator: (rules, value, callback) => {
        if (value !== formData.password) {
          callback(new Error("两次密码不一致"));
        } else {
          callback();
        }
      },
      trigger: "blur",
    },
  ],
});

// 表单提交
const router = useRouter();
const submitFormRef = ref(null);
const submitForm = async (formEl) => {
  if (!formEl) return;
  formEl.validate(async (valid) => {
    const { data } = await register(formData);
    console.log(data);
    if (data.code === "BUSINESS_ERROR") {
      ElMessage.error(data.msg);
    }
    if (!data) {
      ElMessage.success("注册成功");
      router.push("/auth/login");
    }
  });
};
</script>

<template>
  <div class="container">
    <div class="title">
      <div class="title-text">
        <h2>创建您的账户</h2>
        <p>请填写注册信息，开始使用心理健康AI助手</p>
      </div>
    </div>
    <div class="form-container">
      <el-form
        label-position="top"
        :model="formData"
        :rules="rules"
        ref="submitFormRef"
      >
        <el-form-item label="用户名或邮箱" prop="username">
          <el-input
            v-model="formData.username"
            placeholder="请输入用户名"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input
            v-model="formData.email"
            placeholder="请输入邮箱"
            :prefix-icon="Message"
          />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input
            v-model="formData.nickname"
            placeholder="请输入昵称（可选）"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input
            v-model="formData.phone"
            placeholder="请输入手机号（可选）"
            :prefix-icon="Iphone"
          />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="formData.password"
            placeholder="请输入密码"
            :prefix-icon="Lock"
            type="password"
            show-password
          />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input
            v-model="formData.confirmPassword"
            placeholder="请确认密码"
            :prefix-icon="Lock"
            type="password"
            show-password
          />
        </el-form-item>
        <el-form-item>
          <!-- 给注册按钮一个浅黄色的背景 -->
          <el-button
            type="primary"
            class="btn"
            @click="submitForm(submitFormRef)"
            style="background-color: #fff; color: #000; border-color: #f8ce8c"
            >注册</el-button
          >
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.container {
  width: 350px;

  .flex-box {
    display: flex;
    align-items: center;
  }

  .title {
    .title-text {
      text-align: center;

      h2 {
        font-size: 24px;
        margin-bottom: 6px;
      }

      p {
        font-size: 14px;
        color: #6b7280;
      }
    }
  }

  .form-container {
    margin-top: 20px;

    .btn {
      margin-top: 20px;
      width: 100%;
    }

    .footer {
      padding: 20px;
      text-align: center;
    }
  }
}

@media (max-width: 768px) {
  .container {
    width: 100%;
    max-width: 350px;
    padding: 0 20px;

    .title {
      .title-text {
        h2 {
          font-size: 22px;
        }

        p {
          font-size: 13px;
        }
      }
    }
  }
}
</style>
