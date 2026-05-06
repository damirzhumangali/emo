function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="shell">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <a href="#top">
              Health<span>Assist</span>
            </a>
            <p>
              Intelligent clinical support for the modern healthcare system.
              Software meets medicine.
            </p>
          </div>

          <div className="site-footer__column">
            <span>Services</span>
            <a href="#platform">AI Diagnostics</a>
            <a href="#why">Clinical Support</a>
            <a href="#platform">Robotics Integration</a>
            <a href="#platform">Analytics Suite</a>
          </div>

          <div className="site-footer__column">
            <span>Contact</span>
            <a href="mailto:hello@healthassist.ai">Request Demo</a>
            <a href="mailto:sales@healthassist.ai">Enterprise Sales</a>
            <a href="mailto:support@healthassist.ai">Support Center</a>
            <a href="mailto:partners@healthassist.ai">Partners</a>
          </div>

          <div className="site-footer__column">
            <span>Legal</span>
            <a href="mailto:legal@healthassist.ai?subject=Privacy%20Request">Privacy Policy</a>
            <a href="mailto:legal@healthassist.ai?subject=Terms%20Request">Terms of Service</a>
            <a href="mailto:legal@healthassist.ai?subject=HIPAA%20Notice">HIPAA Notice</a>
            <a href="mailto:security@healthassist.ai?subject=Security%20Question">Security</a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>(c) 2026 HealthAssist, Inc. All rights reserved.</span>
          <span>Medical AI Platform - Software + Robotics - Clinical Support</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
