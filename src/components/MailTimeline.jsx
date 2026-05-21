import { FaInbox, FaPaperPlane, FaCheckCircle } from "react-icons/fa";

export default function MailTimeline({ items = [] }) {
  const getIcon = (type) => {
    switch (type) {
      case "incoming":
        return <FaInbox className="timeline-icon incoming" />;

      case "outgoing":
        return <FaPaperPlane className="timeline-icon outgoing" />;

      case "done":
        return <FaCheckCircle className="timeline-icon done" />;

      default:
        return <FaInbox className="timeline-icon incoming" />;
    }
  };

  return (
    <div className="timeline-wrapper glass">
      <div className="timeline-header">
        <h2>Mail Timeline Activity</h2>
        <p>Pelacakan aktivitas surat secara realtime</p>
      </div>

      <div className="timeline">
        {items.length === 0 ? (
          <div className="timeline-empty">
            Belum ada aktivitas surat
          </div>
        ) : (
          items.map((item, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-left">
                {getIcon(item.type)}

                {index !== items.length - 1 && (
                  <div className="timeline-line"></div>
                )}
              </div>

              <div className="timeline-content">
                <div className="timeline-top">
                  <h3>{item.title}</h3>

                  <span className={`badge ${item.status}`}>
                    {item.status}
                  </span>
                </div>

                <p>{item.description}</p>

                <div className="timeline-footer">
                  <span>{item.user}</span>
                  <span>{item.time}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}