import resume from "../assets/janhvi_resume__Copy_.pdf";

function ResumeButton() {
  return (
    <a href={resume} download className="resume-btn">
      Download Resume
    </a>
  );
}

export default ResumeButton;
