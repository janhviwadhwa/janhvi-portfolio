function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="card">
        <h3>Wander Wise</h3>
        <a
          href="https://github.com/janhviwadhwa/Wanderwise"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project →
        </a>
        <p>AI-powered travel suggestion app with personalized recommendations.</p>
        <p> Integrated an AI chat interface to provide personalized travel plans based on user preferences and budget.</p>
        <p> Added features like budget-based destination filtering and nearby place recommendations.</p>
      </div>

      <div className="card">
        <h3>ShopTogether</h3>
        <a
          href="https://github.com/janhviwadhwa/ShopTogetherMYNTRA"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project →
        </a>
        <p>Collaborative shopping app built for Myntra Hackathon.</p>
        <p>Encourages community-driven trends by displaying products with the highest engagement (likes, stars).</p>
        <p> Promotes social shopping by allowing users to discover what others are buying in real-time.</p>
      </div>

      <div className="card">
        <h3>Audio-Video Processing</h3>
        <a
          href="https://colab.research.google.com/drive/1EIR_reC44A8w6jqOYY3PLol9_UnKjYv9?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project →
        </a>
        <p>Speech recognition & video generation pipeline using Python.</p>
        <p>Integrated SpeechRecognition with FFmpeg to extract audio from uploaded videos and perform accurate speech-to-text
transcription.</p>
<p>Automated the complete workflow from text → speech → video → audio extraction → transcription for seamless multimedia
processing.</p>
      </div>
    </section>
  );
}

export default Projects;
