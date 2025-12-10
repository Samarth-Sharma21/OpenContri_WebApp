'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Twitter, Mail } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'Features', href: '#features' },
    { label: 'Discover', href: '/discover' },
    { label: 'Search Repos', href: '#search' },
    { label: 'Profiles', href: '#profiles' },
  ],
  resources: [
    { label: 'Documentation', href: '/docs' },
    { label: 'API', href: '/api' },
    { label: 'Changelog', href: '/changelog' },
    { label: 'Status', href: '/status' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Cookies', href: '/cookies' },
  ],
};

const socialLinks = [
  {
    icon: <Github className='w-5 h-5' />,
    href: 'https://github.com/opencontri',
    label: 'GitHub',
  },
  {
    icon: <Twitter className='w-5 h-5' />,
    href: 'https://twitter.com/opencontri',
    label: 'Twitter',
  },
  {
    icon: <Mail className='w-5 h-5' />,
    href: 'mailto:hello@opencontri.dev',
    label: 'Email',
  },
];

export function Footer() {
  return (
    <footer className='relative border-t border-border bg-card/30'>
      <div className='max-w-7xl mx-auto px-4 md:px-8 py-16'>
        {/* Main footer content */}
        <div className='grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12'>
          {/* Brand column */}
          <div className='col-span-2 md:col-span-1'>
            <Link href='/' className='flex items-center gap-2 mb-4'>
              <div className='w-8 h-8 rounded-lg bg-primary flex items-center justify-center'>
                <span className='text-primary-foreground font-bold text-sm'>
                  OC
                </span>
              </div>
              <span className='font-semibold text-foreground text-lg tracking-tight'>
                OpenContri
              </span>
            </Link>
            <p className='text-muted-foreground text-sm mb-6 max-w-xs'>
              The developer-centric platform where you share what you build, not
              just link a repo.
            </p>

            {/* Social links */}
            <div className='flex items-center gap-3'>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='p-2 rounded-lg bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors duration-200'
                  aria-label={social.label}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div>
            <h4 className='font-semibold text-foreground text-sm mb-4'>
              Product
            </h4>
            <ul className='space-y-3'>
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className='text-muted-foreground text-sm hover:text-foreground transition-colors duration-200'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className='font-semibold text-foreground text-sm mb-4'>
              Resources
            </h4>
            <ul className='space-y-3'>
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className='text-muted-foreground text-sm hover:text-foreground transition-colors duration-200'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className='font-semibold text-foreground text-sm mb-4'>
              Company
            </h4>
            <ul className='space-y-3'>
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className='text-muted-foreground text-sm hover:text-foreground transition-colors duration-200'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className='font-semibold text-foreground text-sm mb-4'>
              Legal
            </h4>
            <ul className='space-y-3'>
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className='text-muted-foreground text-sm hover:text-foreground transition-colors duration-200'>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className='mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4'>
          <p className='text-muted-foreground text-sm'>
            © {new Date().getFullYear()} OpenContri. All rights reserved.
          </p>
          <p className='text-muted-foreground text-sm font-mono'>
            Built with <span className='text-primary'>♥</span> for developers
          </p>
        </div>
      </div>
    </footer>
  );
}
