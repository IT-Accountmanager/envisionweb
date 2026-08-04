import React from 'react';

const ResearchInsights = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.mainTitle}>Research and insights</h1>
      
      <div style={styles.grid}>
        {/* Card 1 */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.institute}>Captain Rasarch Institute</span>
          </div>
          <h2 style={styles.cardTitle}>Al and Gen AI in business operations</h2>
          <div style={styles.cardFooter}>
            <span style={styles.tag}>— Captain Rasarch Institute</span>
          </div>
        </div>

        {/* Card 2 */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.institute}>CARCASON RESEARCH INSTITUTE</span>
          </div>
          <h2 style={styles.cardTitle}>Al agents</h2>
          <div style={styles.cardFooter}>
            <span style={styles.tag}>— Agent</span>
          </div>
        </div>

        {/* Card 3 */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.institute}>CARCASON RESEARCH INSTITUTE</span>
          </div>
          <h2 style={styles.cardTitle}>Data-powered Innovation Review | Wave 10</h2>
          <div style={styles.cardFooter}>
            <span style={styles.tag}>— Agent</span>
          </div>
        </div>

        {/* Card 4 */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.institute}>Captain Rasarch Institute</span>
          </div>
          <h2 style={styles.cardTitle}>Unleashing confidence in AI</h2>
          <div style={styles.cardFooter}>
            <span style={styles.tag}>— Retail of new</span>
          </div>
        </div>

        {/* Card 5 */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.institute}>Captain Rasarch Institute</span>
          </div>
          <h2 style={styles.cardTitle}>Multi-agent AI – 21st century automation revolution</h2>
          <div style={styles.cardFooter}>
            <span style={styles.tag}>— Captain Rasarch Institute</span>
          </div>
        </div>

        {/* Card 6 */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.institute}>CANCASON RESEARCH INSTITUTE</span>
          </div>
          <h2 style={styles.cardTitle}>Conversations for Tomorrow #9: Generative AI</h2>
          <div style={styles.cardFooter}>
            <span style={styles.tag}>— Agent</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: '"Helvetica Neue", Arial, sans-serif',
    color: '#333',
  },
  mainTitle: {
    fontSize: '32px',
    fontWeight: '600',
    marginBottom: '40px',
    textAlign: 'center',
    letterSpacing: '0.5px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '30px',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    padding: '25px',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '200px',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    border: '1px solid #eaeaea',
  },
  cardHeader: {
    marginBottom: '15px',
  },
  institute: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#666',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '500',
    lineHeight: '1.4',
    margin: '0 0 15px 0',
    flexGrow: 1,
    color: '#222',
  },
  cardFooter: {
    marginTop: 'auto',
  },
  tag: {
    fontSize: '14px',
    color: '#888',
    fontStyle: 'italic',
  },
  // Media queries for responsiveness
  '@media (max-width: 768px)': {
    grid: {
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
    },
    card: {
      padding: '20px',
    },
    mainTitle: {
      fontSize: '28px',
    },
  },
  '@media (max-width: 480px)': {
    grid: {
      gridTemplateColumns: '1fr',
      gap: '15px',
    },
    container: {
      padding: '20px 15px',
    },
    mainTitle: {
      fontSize: '24px',
      marginBottom: '30px',
    },
    cardTitle: {
      fontSize: '16px',
    },
  },
};


const mediaQueries = `
  @media (max-width: 768px) {
    .research-grid {
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)) !important;
      gap: 20px !important;
    }
    .research-card {
      padding: 20px !important;
    }
    .research-main-title {
      font-size: 28px !important;
    }
  }
  @media (max-width: 480px) {
    .research-grid {
      grid-template-columns: 1fr !important;
      gap: 15px !important;
    }
    .research-container {
      padding: 20px 15px !important;
    }
    .research-main-title {
      font-size: 24px !important;
      margin-bottom: 30px !important;
    }
    .research-card-title {
      font-size: 16px !important;
    }
  }
`;

// We'll add the media queries to the document head
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = mediaQueries;
  document.head.appendChild(style);
}

export default ResearchInsights;