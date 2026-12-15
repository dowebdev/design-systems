// NotificationsPanel.jsx — right rail with notifications, activities, contacts
function NotificationsPanel() {
  const notifs = [
    { icon: "bug", text: "You have a bug that needs..." , time: "Just now" },
    { icon: "user", text: "New user registered",          time: "59 minutes ago" },
    { icon: "bug", text: "You have a bug that needs...",  time: "12 hours ago" },
    { icon: "broadcast", text: "Andi Lane subscribed to you", time: "Today, 11:59 AM" },
  ];
  const acts = [
    { who: "byewind",     text: "You have a bug that needs...",  time: "Just now" },
    { who: "female-14",   text: "Released a new version",         time: "59 minutes ago" },
    { who: "2c391577d6d0",text: "Submitted a bug",                time: "12 hours ago" },
    { who: "3bcd9f279d06",text: "Modified A data in Page X",      time: "Today, 11:59 AM" },
    { who: "4f050c9b8fef",text: "Deleted a page in Project X",    time: "Feb 2, 2026" },
  ];
  const contacts = [
    { who: "byewind",     name: "Natali Craig" },
    { who: "female-14",   name: "Drew Cano" },
    { who: "2c391577d6d0",name: "Orlando Diggs" },
    { who: "3bcd9f279d06",name: "Andi Lane" },
    { who: "4f050c9b8fef",name: "Kate Morrison" },
    { who: "6b523fbe7c6e",name: "Koray Okumus" },
  ];

  const iconBg = { bug: "#E3F5FF", user: "#E5ECF6", broadcast: "#C6C7F8" };
  const iconGlyph = { bug: "ph-bug", user: "ph-user-plus", broadcast: "ph-broadcast" };

  return (
    <aside className="s-rail">
      <section>
        <div className="s-rail-title">Notifications</div>
        <ul className="s-rail-list">
          {notifs.map((n, i) => (
            <li key={i}>
              <span className="s-rail-icon" style={{ background: iconBg[n.icon] }}>
                <i className={`ph ${iconGlyph[n.icon]}`}></i>
              </span>
              <div className="s-rail-text"><div>{n.text}</div><div className="s-rail-time">{n.time}</div></div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="s-rail-title">Activities</div>
        <ul className="s-rail-list s-rail-list-line">
          {acts.map((a, i) => (
            <li key={i}>
              <span className="s-rail-av" style={{ backgroundImage: `url(../../assets/avatars/${a.who}.png)` }} />
              <div className="s-rail-text"><div>{a.text}</div><div className="s-rail-time">{a.time}</div></div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="s-rail-title">Contacts</div>
        <ul className="s-rail-list s-rail-list-tight">
          {contacts.map((c, i) => (
            <li key={i}>
              <span className="s-rail-av" style={{ backgroundImage: `url(../../assets/avatars/${c.who}.png)` }} />
              <div className="s-rail-text"><div>{c.name}</div></div>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

window.NotificationsPanel = NotificationsPanel;
