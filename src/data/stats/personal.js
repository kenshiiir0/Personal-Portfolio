const data = [
  {
    key: 'resume-image',
    value: (
      <div style={{ textAlign: 'center', width: '100%', marginTop: '2rem' }}>
        <img
          src="/images/resume.jpg"
          alt="Resume"
          style={{
            width: '80%',
            maxWidth: '700px',
            height: 'auto',
            borderRadius: '12px',
            margin: '0 auto 1rem',
            display: 'block',
          }}
        />
        <a
          href="/images/resume.jpg"
          download="Cedric_Resume.jpg"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            fontWeight: 'bold',
            color: '#fff',
            backgroundColor: '#007BFF',
            borderRadius: '8px',
            textDecoration: 'none',
            transition: 'background-color 0.3s ease',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#0056b3')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#007BFF')}
        >
          Download Resume
        </a>
      </div>
    ),
  },
];

export default data;
