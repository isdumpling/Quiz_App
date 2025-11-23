import React, { useState, useRef, useEffect } from 'react';
import { CheckCircle, XCircle, BookOpen, List, Upload, RefreshCw, ChevronRight, Award, Grid, ArrowLeft, FileJson, Trash2, Plus } from 'lucide-react';

// --- 默认题库数据 ---
const DEMO_BANKS = [
  {
    id: 'bank_001',
    title: "Web前端基础测试",
    description: "包含 HTML, CSS, JavaScript 的基础概念",
    questions: [
      {
        "id": 1,
        "question": "以下哪种编程语言主要用于网页的动态交互？",
        "options": ["HTML", "CSS", "JavaScript", "SQL"],
        "answer": "JavaScript",
        "explanation": "JavaScript 是 Web 开发中实现动态交互的核心脚本语言。"
      },
      {
        "id": 2,
        "question": "在 CSS 中，'flex' 是什么的缩写？",
        "options": ["Flexible Box", "Floating Box", "Fixed Layout", "Format Level"],
        "answer": "Flexible Box",
        "explanation": "Flexbox 布局模块旨在提供一种更有效的方式来布局容器中项目。"
      }
    ]
  },
  {
    id: 'bank_002',
    title: "React 框架专项",
    description: "组件、Hooks 及生态系统相关题目",
    questions: [
      {
        "id": 1,
        "question": "React 是由哪家公司开发的？",
        "options": ["Google", "Facebook (Meta)", "Microsoft", "Amazon"],
        "answer": "Facebook (Meta)",
        "explanation": "React 是由 Facebook（现 Meta）的工程师 Jordan Walke 创建的。"
      },
      {
        "id": 2,
        "question": "useEffect Hook 在什么情况下执行？",
        "options": ["仅在组件挂载时", "仅在组件卸载时", "每次渲染后（除非指定依赖）", "仅在点击事件发生时"],
        "answer": "每次渲染后（除非指定依赖）",
        "explanation": "默认情况下，useEffect 在每次渲染完成后运行。可以通过依赖数组控制其执行时机。"
      }
    ]
  }
];

const App = () => {
  // 常量：localStorage 键名
  const STORAGE_KEY = 'quizmaster_banks';
  
  // 初始化：从 localStorage 加载题库数据，如果没有则使用默认数据
  const getInitialBanks = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // 如果有保存的数据且不为空，使用保存的数据
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (err) {
      console.error('Failed to load banks from localStorage:', err);
    }
    // 否则使用默认数据
    return DEMO_BANKS;
  };
  
  // 状态：所有题库
  const [banks, setBanks] = useState(getInitialBanks);
  // 状态：当前选中的题库ID (null 表示在首页)
  const [activeBankId, setActiveBankId] = useState(null);
  
  // 持久化：每当 banks 变化时，保存到 localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(banks));
    } catch (err) {
      console.error('Failed to save banks to localStorage:', err);
    }
  }, [banks]);

  // 获取当前激活的题库数据
  const activeBank = banks.find(b => b.id === activeBankId);

  // 处理添加新题库（通过上传）
  const handleAddBank = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result);
        
        // 支持两种格式：
        // 1. 直接的问题数组: [{ id, question, options, answer, explanation }, ...]
        // 2. 题库对象数组: [{ id, title, description, questions: [...] }]
        
        if (Array.isArray(json)) {
          // 检查是否是题库对象格式（第一个元素包含 questions 字段）
          if (json.length > 0 && json[0].questions && Array.isArray(json[0].questions)) {
            // 格式2：题库对象数组
            const bankData = json[0];
            const newBank = {
              id: bankData.id || `bank_${Date.now()}`,
              title: bankData.title || file.name.replace('.json', ''),
              description: bankData.description || `导入于 ${new Date().toLocaleDateString()}`,
              questions: bankData.questions
            };
            setBanks([...banks, newBank]);
          } else {
            // 格式1：直接的问题数组
            const newBank = {
              id: `bank_${Date.now()}`,
              title: file.name.replace('.json', ''), // 使用文件名作为标题
              description: `导入于 ${new Date().toLocaleDateString()}`,
              questions: json
            };
            setBanks([...banks, newBank]);
          }
        } else {
          alert("文件格式错误：JSON 内容必须是数组");
        }
      } catch (err) {
        alert("无法解析文件: " + err.message);
      }
    };
    reader.readAsText(file);
  };

  // 删除题库
  const handleDeleteBank = (e, id) => {
    e.stopPropagation(); // 防止触发卡片点击
    if (window.confirm("确定要删除这个题库吗？")) {
        setBanks(banks.filter(b => b.id !== id));
    }
  };

  // 更新当前题库的题目数据 (在 Admin 模式下修改或重新上传时)
  const updateActiveBankQuestions = (newQuestions) => {
    setBanks(banks.map(b => 
        b.id === activeBankId 
        ? { ...b, questions: newQuestions } 
        : b
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* 顶部导航栏 */}
      <nav className="bg-white shadow-sm sticky top-0 z-10 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => setActiveBankId(null)}>
              <BookOpen className="h-7 w-7 text-blue-600 mr-2" />
              <span className="font-bold text-xl tracking-tight text-gray-900">QuizMaster</span>
            </div>
            
            {activeBank && (
                <div className="flex items-center space-x-4">
                    <span className="hidden sm:inline text-sm text-gray-500 border-r border-gray-300 pr-4 mr-1">
                        正在浏览: <span className="font-medium text-gray-900">{activeBank.title}</span>
                    </span>
                    <button 
                        onClick={() => setActiveBankId(null)}
                        className="flex items-center text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4 mr-1" />
                        返回题库列表
                    </button>
                </div>
            )}
          </div>
        </div>
      </nav>

      {/* 主内容区 */}
      <main className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {activeBank ? (
            // --- 详情模式：答题/管理 ---
            <QuizWorkspace 
                key={activeBank.id} // key 变化时强制刷新组件状态
                bank={activeBank} 
                onUpdateQuestions={updateActiveBankQuestions}
            />
        ) : (
            // --- 首页：题库仪表盘 ---
            <Dashboard 
                banks={banks} 
                onSelect={setActiveBankId} 
                onAddBank={handleAddBank}
                onDelete={handleDeleteBank}
            />
        )}
      </main>
    </div>
  );
};

// ==========================================
// 1. 仪表盘组件 (Dashboard)
// ==========================================
const Dashboard = ({ banks, onSelect, onAddBank, onDelete }) => {
    const fileInputRef = useRef(null);

    return (
        <div className="animate-in fade-in duration-500">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-4">选择一个题库开始练习</h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    您可以点击下方的现有题库进入答题，或者点击“导入新题库”上传您自己的 JSON 题目文件。
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* 添加新题库按钮 */}
                <div 
                    onClick={() => fileInputRef.current.click()}
                    className="group relative flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer min-h-[200px]"
                >
                    <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                        <Plus className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-700">导入新题库</h3>
                    <p className="text-sm text-gray-500 mt-1 text-center">上传 JSON 文件</p>
                    <input 
                        type="file" 
                        accept=".json" 
                        className="hidden" 
                        ref={fileInputRef}
                        onChange={(e) => {
                            if(e.target.files[0]) onAddBank(e.target.files[0]);
                            e.target.value = null; // 重置 input
                        }}
                    />
                </div>

                {/* 现有题库列表 */}
                {banks.map(bank => (
                    <div 
                        key={bank.id}
                        onClick={() => onSelect(bank.id)}
                        className="group relative bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="bg-purple-100 p-3 rounded-lg">
                                <FileJson className="h-6 w-6 text-purple-600" />
                            </div>
                            <button 
                                onClick={(e) => onDelete(e, bank.id)}
                                className="text-gray-300 hover:text-red-500 transition-colors p-1 hover:bg-red-50 rounded"
                                title="删除题库"
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>
                        
                        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-purple-600 transition-colors">
                            {bank.title}
                        </h3>
                        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
                            {bank.description}
                        </p>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                            <span className="text-sm font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
                                {bank.questions.length} 道题目
                            </span>
                            <span className="text-blue-600 text-sm font-medium flex items-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                                开始答题 <ChevronRight className="h-4 w-4 ml-1" />
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ==========================================
// 2. 工作区组件 (QuizWorkspace) - 包含之前的 Student/Admin 逻辑
// ==========================================
const QuizWorkspace = ({ bank, onUpdateQuestions }) => {
  const [view, setView] = useState('student'); // 'student' or 'admin'
  // 使用本地状态是为了答题过程中的交互，但数据源来自 prop: bank
  
  return (
    <div className="max-w-3xl mx-auto animate-in slide-in-from-right-8 duration-500">
      {/* 顶部切换 Tab */}
      <div className="flex justify-center mb-8">
        <div className="bg-white p-1 rounded-lg shadow-sm border border-gray-200 inline-flex">
            <button
                onClick={() => setView('student')}
                className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${
                view === 'student' 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
            >
                学生答题模式
            </button>
            <button
                onClick={() => setView('admin')}
                className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${
                view === 'admin' 
                    ? 'bg-purple-600 text-white shadow-md' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
            >
                题库预览管理
            </button>
        </div>
      </div>

      {view === 'student' ? (
        <StudentView questions={bank.questions} />
      ) : (
        <AdminView questions={bank.questions} setQuestions={onUpdateQuestions} />
      )}
    </div>
  );
};

// --- 学生答题视图 (保持不变，样式微调) ---
const StudentView = ({ questions }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = questions[currentIndex] || {};
  
  // 监听题目切换，确保每次切换时重置答题状态
  useEffect(() => {
    setSelectedOption(null);
    setIsAnswered(false);
  }, [currentIndex]);

  const handleOptionClick = (option) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === currentQuestion.answer) setScore(prev => prev + 1);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      // 状态重置由 useEffect 处理，确保同步
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  if (!questions || questions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
        <p className="text-gray-500">此题库暂无题目，请切换到管理模式导入。</p>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-10 text-center border border-gray-100">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-yellow-50 rounded-full mb-6">
          <Award className="h-12 w-12 text-yellow-500" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">挑战完成!</h2>
        <div className="flex justify-center items-baseline space-x-2 mb-8">
            <span className="text-6xl font-black text-blue-600">{score}</span>
            <span className="text-gray-400 text-xl font-medium">/ {questions.length}</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3 mb-8 overflow-hidden">
          <div className="bg-blue-500 h-3 rounded-full" style={{ width: `${(score / questions.length) * 100}%` }}></div>
        </div>
        <button onClick={restartQuiz} className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-blue-500/30">
          <RefreshCw className="mr-2 h-5 w-5" /> 重新开始
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 min-h-[400px] flex flex-col">
      <div className="bg-gray-50 h-2 w-full">
        <div className="bg-blue-500 h-2 transition-all duration-500" style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}></div>
      </div>

      <div className="p-6 sm:p-10 flex-grow flex flex-col">
        <div className="flex justify-between items-center mb-8">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Question {currentIndex + 1} / {questions.length}</span>
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Score: {score}</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8 leading-snug">{currentQuestion.question}</h3>

        <div className="space-y-3 mb-8">
          {currentQuestion.options?.map((option, idx) => {
            let optionClass = "border-gray-200 hover:bg-gray-50 hover:border-blue-300";
            let icon = null;
            if (isAnswered) {
              if (option === currentQuestion.answer) {
                optionClass = "bg-green-50 border-green-500 text-green-800 ring-1 ring-green-500";
                icon = <CheckCircle className="h-5 w-5 text-green-600" />;
              } else if (option === selectedOption) {
                optionClass = "bg-red-50 border-red-500 text-red-800 ring-1 ring-red-500";
                icon = <XCircle className="h-5 w-5 text-red-600" />;
              } else {
                optionClass = "border-gray-100 text-gray-400 opacity-50";
              }
            } else if (selectedOption === option) {
                optionClass = "border-blue-500 ring-1 ring-blue-500 bg-blue-50";
            }
            return (
              <button key={idx} onClick={() => handleOptionClick(option)} disabled={isAnswered} className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex justify-between items-center font-medium ${optionClass}`}>
                {option}
                {icon}
              </button>
            );
          })}
        </div>

        <div className={`mt-auto transition-all duration-300 ${isAnswered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
            <div className={`p-4 rounded-lg mb-4 text-sm ${selectedOption === currentQuestion.answer ? 'bg-green-50 text-green-800 border border-green-100' : 'bg-red-50 text-red-800 border border-red-100'}`}>
                <span className="font-bold block mb-1">{selectedOption === currentQuestion.answer ? "🎉 回答正确" : "❌ 回答错误"}</span>
                {currentQuestion.explanation}
            </div>
            <div className="flex justify-end">
                <button onClick={handleNext} className="inline-flex items-center px-6 py-3 bg-gray-900 hover:bg-black text-white font-bold rounded-lg transition-colors shadow-md">
                    {currentIndex === questions.length - 1 ? "查看成绩" : "下一题"} <ChevronRight className="ml-2 h-4 w-4" />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

// --- 题库管理视图 (保持不变，逻辑微调) ---
const AdminView = ({ questions, setQuestions }) => {
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target.result);
        if (Array.isArray(json) && json.length > 0) {
            setQuestions(json); // 这里只更新当前题库的 questions
            alert("当前题库内容已更新！");
        } else {
            throw new Error("JSON格式不正确");
        }
      } catch (err) {
        alert("解析失败: " + err.message);
      }
    };
    reader.readAsText(file);
  };

  const downloadTemplate = () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(questions, null, 2));
      const a = document.createElement('a');
      a.href = dataStr;
      a.download = "current_questions.json";
      a.click();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
            <h3 className="text-lg font-bold text-gray-900">题目列表</h3>
            <p className="text-sm text-gray-500">预览或替换当前题库的内容</p>
        </div>
        <div className="flex space-x-3">
             <button onClick={downloadTemplate} className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50">导出JSON</button>
             <button onClick={() => fileInputRef.current.click()} className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 shadow-sm">
                <Upload className="mr-2 h-4 w-4" /> 替换本题库
             </button>
             <input type="file" accept=".json" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-gray-200 p-5 hover:border-purple-200 transition-colors">
            <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900"><span className="text-purple-500 mr-2">Q{idx + 1}.</span>{q.question}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
                {q.options.map((opt, i) => (
                    <span key={i} className={`px-3 py-1 rounded-full text-xs border ${opt === q.answer ? "bg-green-50 border-green-200 text-green-700 font-bold" : "bg-gray-50 border-gray-100 text-gray-600"}`}>
                        {opt}
                    </span>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;