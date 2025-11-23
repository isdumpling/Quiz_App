# 🧀 芝士 Quiz

> **“芝士”就是力量！** 这是一个帮你把 AI 生成的内容变成“真·题库”的复习神器。



## 🤔 芝士什么？

期末周到了，还在对着 ChatGPT 生成的一大段纯文本题目发愁吗？还在用手遮着屏幕下方的答案，假装自己在考试吗？😫

**拒绝枯燥，拒绝手动挡！**

我想开发这个小应用，初衷很简单：让 AI 帮我出题，让这个 App 陪我刷题。

你只需要把 Prompt（提示词）扔给 AI，拿到它生成的 JSON 数据，一键“投喂”给这个应用，就能立刻拥有一个交互友好、支持即时反馈的专属题库。

复习，也可以很优雅。✨



## 🔮 召唤题目咒语 (Prompt)

想要生成完美的题库？请把下面这段“咒语”发送给 ChatGPT、Claude 或其他大模型：

<details>
<summary><strong>👉 点我展开，复制提示词 (Prompt)</strong></summary>
> **Prompt:**
>
> **Role:** You are an expert exam creator and educator.
>
> **Task:** Based on the knowledge points in the uploaded document, generate a quiz containing **50 single-choice questions**.
>
> **Requirements:**
>
> 1. **Language:** All content (titles, questions, options, explanations) must be in **English** (Change to Chinese if needed).
> 2. **Format:** Strictly follow the JSON structure provided below. Do not include any markdown formatting (like ```json) or conversational text. Just the raw JSON object.
> 3. **Content:** The questions should cover key concepts from the document, ranging from basic to advanced levels.
> 4. **Quantity:** Exactly 50 questions (Adjust as needed).
>
> **JSON Structure Example:**
>
> JSON
>
> ```
> {
>   "id": "bank_custom_01",
>   "title": "Key Concepts Quiz",
>   "description": "A comprehensive quiz based on the provided document.",
>   "questions": [
>     {
>       "id": 1,
>       "question": "What is the primary function of...?",
>       "options": ["Option A", "Option B", "Option C", "Option D"],
>       "answer": "Option B",
>       "explanation": "Brief explanation of why Option B is correct based on the text."
>     }
>     // ... generate 50 items in total
>   ]
> }
> ```
</details>


------



## 🎮 如何食用？

### 1. 投喂题目 (Upload)

把 AI 生成的 JSON 文件保存好，点击上传。

> ⚠️ **注意：** 必须是标准的 JSON 格式哦！格式参考项目里的 `quiz/kafka_chap2.json`。

![上传题目](pictures/image.png)


### 2. 沉浸刷题 (Student Mode)

进入**学生答题模式**，开始你的表演！✅ 支持即时判断对错。

*(答对了！)*
![学生答题模式](pictures/test.png)
![correct](pictures/correct.png)


### 3. 偷看答案 (Preview Mode)

想直接复习知识点？**题库预览**模式让你一览无余。

![preview](pictures/preview.png)


## 🚀 跑起来！(Get Started)

无论你是爱折腾的开发者，还是只想安静刷题的用户，都有适合你的启动方式。

### 💻 极客版 (Web)

如果你想自己运行代码，或者进行二次开发：

**1. 克隆仓库**

```Bash
git clone git@github.com:isdumpling/Quiz_App.git
# 或者
git clone https://github.com/isdumpling/Quiz_App.git
```

**2. 进入目录**

```Bash
cd Quiz_App
```

**3. 安装依赖** (给项目加点油)

```Bash
npm install
```

**4. 启动引擎**

```Bash
npm run dev
```

**5. 尽情享用**

打开浏览器访问 http://localhost:5173 即可！

### 📦 懒人直通车 (Windows App)

不想敲代码？没问题，这里有打包好的 `.exe` 程序，解压即用！

- **下载地址：** [百度网盘链接](https://pan.baidu.com/s/11XbNUQA1zvrkNXE62Eo5Pw?pwd=4wae)
- **提取码：** `4wae`
- **使用方法：** 下载 `win-unpacked.zip` -> 解压 -> 运行 `win-unpacked/Quiz App.exe`

**Enjoy your Quiz! 祝大家期末全 4.0！💯**

