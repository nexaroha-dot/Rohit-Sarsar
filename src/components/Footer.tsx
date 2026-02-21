import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageSquare, Linkedin, Instagram } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
        <div>
          <Link to="/" className="text-2xl font-display font-bold">
            <span className="text-accent-cyan">R</span>S — rohitsarsar.online
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-text-secondary">
          <Link to="/" className="hover:text-accent-cyan">Home</Link>
          <Link to="/about" className="hover:text-accent-cyan">About</Link>
          <Link to="/skills" className="hover:text-accent-cyan">Skills</Link>
          <Link to="/work" className="hover:text-accent-cyan">Work</Link>
          <Link to="/services" className="hover:text-accent-cyan">Services</Link>
          <Link to="/pitch" className="hover:text-accent-cyan">Why Custom Systems</Link>
          <Link to="/contact" className="hover:text-accent-cyan">Contact</Link>
        </div>

        <div className="flex justify-end gap-6">
          <a href="mailto:rohitsarsar109@gmail.com" className="text-text-secondary hover:text-accent-cyan transition-colors">
            <Mail size={20} />
          </a>
          <a href="https://wa.me/919099902148" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-cyan transition-colors">
            <MessageSquare size={20} />
          </a>
          <a href="https://www.linkedin.com/in/rohitsarsar" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-cyan transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="https://www.instagram.com/rohitsarsar109" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-accent-cyan transition-colors">
            <Instagram size={20} />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border/50 text-center text-xs text-text-secondary">
        <p>© 2026 Rohit Sarsar · Business Systems Consultant · Mundra, Gujarat, India</p>
        <p className="mt-2">Turning Manual Work into Intelligent Systems.</p>
      </div>
    </footer>
  );
};
