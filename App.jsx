import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OnboardingScreen from "./components/OnboardingScreen.jsx";
import SidePanel        from "./components/SidePanel.jsx";
import QuestionFlow     from "./components/QuestionFlow.jsx";
import ResultView       from "./components/ResultView.jsx";
import { COLOR_CHAT }   from "./data/data.js";
import { pick, playColorSound } from "./utils/utils.js";
import { S } from "./styles.js";

export default function App() {
  const [screen,    setScreen]    = useState("onboarding");
  const [view,      setView]      = useState("result");
  const [mood,      setMood]      = useState("dream");
  const [color,     setColor]     = useState("#7B6EA6");
  const [name,      setName]      = useState("Flowing");
  const [keyword,   setKeyword]   = useState("");
  const [seed,      setSeed]      = useState(0);
  const [colorChat, setColorChat] = useState("");
  const chatTimer = useRef(null);

  const handleColor = useCallback((c) => {
    setColor(c);
    playColorSound(c);
    setColorChat(pick(COLOR_CHAT));
    clearTimeout(chatTimer.current);
    chatTimer.current = setTimeout(() => setColorChat(""), 4000);
  }, []);

  if (screen === "onboarding") {
    return <OnboardingScreen onStart={() => setScreen("main")}/>;
  }

  return (
    <div style={{ minHeight:"100vh", background:"#f1f5f9", padding:"16px" }}>
      <div style={{ maxWidth:1060, margin:"0 auto" }}>

        {/* 헤더 */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:9, background:"#0F172A", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ color:"white", fontWeight:900, fontSize:16, fontFamily:"Georgia,serif" }}>F</span>
            </div>
            <div>
              <div style={{ fontSize:17, fontWeight:900, color:"#0F172A", fontFamily:"Georgia,serif" }}>Flowing</div>
              <div style={{ fontSize:9, color:"#9ca3af", letterSpacing:"0.12em", fontWeight:700 }}>AI BRAND BUILDER</div>
            </div>
          </div>
          <button onClick={() => setSeed(s => s+1)} style={S.btnS}>↻ 새로고침</button>
        </div>

        {/* 메인 그리드 */}
        <div style={{ display:"grid", gridTemplateColumns:"268px 1fr", gap:16, alignItems:"start" }}>
          <div style={{ ...S.card, position:"sticky", top:16, maxHeight:"calc(100vh - 32px)", overflowY:"auto" }}>
            <SidePanel
              mood={mood}       setMood={setMood}
              color={color}     setColor={handleColor}
              name={name}       setName={setName}
              keyword={keyword} setKeyword={setKeyword}
              onStart={() => setView("questions")}
              lastColorChat={colorChat}
            />
          </div>

          <AnimatePresence mode="wait">
            {view === "questions"
              ? <motion.div key="q" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
                  <QuestionFlow mood={mood} onDone={ans => { setKeyword(ans[2]||keyword); setView("result"); }}/>
                </motion.div>
              : <motion.div key={`r-${seed}`} initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
                  <ResultView mood={mood} color={color} name={name||"Flowing"} seed={seed}/>
                </motion.div>
            }
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
