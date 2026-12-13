import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Copy, Check, Terminal, Monitor } from 'lucide-react';
import { DOWNLOAD_URL } from '../../constants';
import { PLATFORM } from '../../platform';

const RELEASES_URL = 'https://github.com/AbyssLinTU/espanso-studio/releases/latest';

const LINUX_STEPS = [
  {
    title: 'Install system libraries (Debian, Ubuntu)',
    command:
      'git clone https://github.com/AbyssLinTU/espanso-studio.git\ncd espanso-studio\n./scripts/setup-linux.sh',
  },
  {
    title: 'Install Node.js and Rust',
    command: "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh",
  },
  {
    title: 'Build the app',
    command: 'npm install\nnpm run tauri build',
  },
  {
    title: 'Run it',
    command:
      'ls src-tauri/target/release/bundle\n./src-tauri/target/release/espanso-studio-pro',
  },
];

const CopyBlock = ({ command }: { command: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative group">
      <pre className="bg-black/40 border border-white/5 rounded-xl p-4 pr-12 text-sm font-mono text-gray-300 overflow-x-auto whitespace-pre">
        {command}
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy commands"
        className="pointer absolute top-3 right-3 p-1.5 rounded-lg bg-white/5 hover:bg-brand/30 text-gray-400 hover:text-white transition-colors"
      >
        {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
      </button>
    </div>
  );
};

export const InstallSection = () => {
  const [platform, setPlatform] = useState<'windows' | 'linux'>(PLATFORM === 'linux' ? 'linux' : 'windows');

  const tabClass = (active: boolean) =>
    `pointer flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
      active ? 'bg-brand text-white shadow-lg shadow-brand/20' : 'text-gray-400 hover:text-white'
    }`;

  return (
    <section id="install" className="max-w-4xl mx-auto py-20 scroll-mt-24">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic mb-4">
          Install
        </h2>
        <p className="text-gray-400">Pick your system. Espanso Studio runs on Windows and Linux.</p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-white/5 border border-white/5 p-1 rounded-2xl gap-1" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={platform === 'windows'}
            onClick={() => setPlatform('windows')}
            className={tabClass(platform === 'windows')}
          >
            <Monitor size={16} />
            Windows
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={platform === 'linux'}
            onClick={() => setPlatform('linux')}
            className={tabClass(platform === 'linux')}
          >
            <Terminal size={16} />
            Linux
          </button>
        </div>
      </div>

      <motion.div
        key={platform}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass rounded-[2rem] p-6 md:p-10 border border-white/5"
        role="tabpanel"
      >
        {platform === 'windows' ? (
          <div className="flex flex-col items-center gap-5 text-center">
            <p className="text-gray-400 max-w-xl">
              Download the installer, run it and start Espanso Studio. If Espanso is missing, the app
              offers to install it.
            </p>
            <a
              href={DOWNLOAD_URL}
              download
              className="pointer inline-flex items-center gap-3 px-8 py-4 bg-brand hover:bg-indigo-600 rounded-2xl font-black text-lg transition-colors no-underline text-white"
            >
              <Download size={22} />
              Download .exe
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <p className="text-gray-400">
              Build from source on Debian or Ubuntu. Other distributions: install the Tauri 2
              prerequisites for your system first. If a Linux package is attached to the latest
              release, you can use it instead.
            </p>
            <ol className="flex flex-col gap-5">
              {LINUX_STEPS.map((step, i) => (
                <li key={step.title} className="flex flex-col gap-2">
                  <span className="text-sm font-bold text-gray-300">
                    <span className="text-brand font-mono mr-2">{i + 1}.</span>
                    {step.title}
                  </span>
                  <CopyBlock command={step.command} />
                </li>
              ))}
            </ol>
            <p className="text-sm text-gray-500">
              On first start the app checks for Espanso. If it is missing, press Install Now: the
              app downloads the official AppImage to ~/.local/bin/espanso. On Wayland the X11 build is
              used and expansion in some apps is limited.
            </p>
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer self-start text-sm font-bold text-brand hover:text-indigo-400 transition-colors no-underline"
            >
              Open latest release on GitHub
            </a>
          </div>
        )}
      </motion.div>
    </section>
  );
};
