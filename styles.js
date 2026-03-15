export const S = {
  card: { background:"white", borderRadius:20, padding:20, boxShadow:"0 1px 6px rgba(0,0,0,0.07)" },
  inp:  { width:"100%", borderRadius:10, border:"1.5px solid #e5e7eb", padding:"9px 12px", fontSize:13, background:"#fafafa", color:"#111", boxSizing:"border-box" },
  ta:   { width:"100%", borderRadius:12, border:"1.5px solid #e5e7eb", padding:"12px 14px", fontSize:14, minHeight:120, background:"#fafafa", color:"#111", resize:"vertical", boxSizing:"border-box" },
  btnP: { display:"flex", alignItems:"center", justifyContent:"center", gap:6, width:"100%", padding:"11px 16px", marginTop:10, background:"#0F172A", color:"white", border:"none", borderRadius:12, fontSize:13, fontWeight:800, cursor:"pointer" },
  btnS: { padding:"7px 14px", background:"white", border:"1.5px solid #e5e7eb", borderRadius:10, fontSize:12, fontWeight:700, cursor:"pointer", color:"#374151" },
};

export function Lbl({ children }) {
  return (
    <div style={{ fontSize:10, fontWeight:800, letterSpacing:"0.18em", color:"#9ca3af", textTransform:"uppercase", marginBottom:5 }}>
      {children}
    </div>
  );
}
