function PageHeader({ title, subtitle, color }) {
  return (
    <div style={{ borderLeft: `4px solid ${color}`, paddingLeft: 12, marginBottom: 20 }}>
      <h2 style={{ margin: 0, color: color }}>{title}</h2>
      <p style={{ margin: 0, color: "#888", fontSize: 14 }}>{subtitle}</p>
    </div>
  );
}

export default PageHeader;
