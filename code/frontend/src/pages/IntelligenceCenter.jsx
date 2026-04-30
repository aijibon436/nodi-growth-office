import React, { useState, useEffect, useCallback } from 'react';
import { getActivity, getActivityFile } from '../api';
import { IntelligenceCenterSkeleton } from '../components/LoadingSkeleton';

export default function IntelligenceCenter() {
  const [files, setFiles] = useState([]);
  const [activeFile, setActiveFile] = useState(null);
  const [fileContent, setFileContent] = useState(null);
  const [loadingContent, setLoadingContent] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      const res = await getActivity();
      setFiles(res.data.data.outputs || []);
      setLastUpdated(new Date().toLocaleTimeString());
      setError(null);
    } catch (err) {
      console.error('IntelCenter fetch error:', err);
      setError('Failed to load files');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleSelectFile = async (filename) => {
    setActiveFile(filename);
    setLoadingContent(true);
    setFileContent(null);
    try {
      const res = await getActivityFile(filename);
      setFileContent(res.data.data);
    } catch (err) {
      console.error('File load error:', err);
      setFileContent({ content: 'Error loading file content', size: 0, last_modified: '' });
    } finally {
      setLoadingContent(false);
    }
  };

  // Group files into folder categories
  const filteredFiles = files.filter(f => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return f.filename.toLowerCase().includes(q);
  });

  // Assign icons based on filename patterns
  const getFileIcon = (name) => {
    if (name.includes('lead') || name.includes('batch') || name.includes('list')) return '📊';
    if (name.includes('report') || name.includes('analysis') || name.includes('landscape')) return '📝';
    if (name.includes('weekly') || name.includes('daily') || name.includes('outreach')) return '📈';
    if (name.includes('log') || name.includes('performance') || name.includes('usage')) return '📋';
    return '📄';
  };

  // Format file size
  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // Format date
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    const time = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (isToday) return `Today ${time}`;
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    if (d.toDateString() === yesterday.toDateString()) return `Yesterday ${time}`;
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  if (loading) {
    return <IntelligenceCenterSkeleton />;
  }

  return (
    <div className="shell-grid shell-grid--intel">
      {error && (
        <div className="error-toast">
          {error}
        </div>
      )}
      <aside style={{ gridArea: 'sidebar', overflowY: 'auto', borderRight: 'var(--border-thin)', background: 'var(--bg-base)', padding: '12px 0' }}>
        <div className="tree-header">
          <span className="tree-header__label">File Browser</span>
          <span className="tree-header__count">{files.length} files</span>
        </div>
        {filteredFiles.length === 0 ? (
          <div className="empty-state" style={{ padding: '24px' }}>
            <div style={{ fontSize: '24px' }}>📁</div>
            <div className="empty-state__title">{searchQuery ? 'No matching files' : 'No files yet'}</div>
            <div className="empty-state__sub">Files will appear once agents generate activity outputs</div>
            <button className="empty-state__action" onClick={fetchData}>↻ Refresh</button>
          </div>
        ) : filteredFiles.map((f, i) => (
          <div key={f.filename}
            className={`tree-item ${activeFile === f.filename ? 'tree-item--active' : ''}`}
            onClick={() => handleSelectFile(f.filename)}
            style={{ animationDelay: `${0.05 + i * 0.03}s` }}>
            <span className="tree-item__icon">{getFileIcon(f.filename)}</span>
            <span className="tree-item__name">{f.filename.replace('.md', '').replace('.csv', '').replace('.log', '')}</span>
            <span className="tree-item__ext">{f.filename.slice(-3)}</span>
          </div>
        ))}
      </aside>

      <main style={{ gridArea: 'main', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="search-bar-wrap">
          <div className="search-bar">
            <span className="search-bar__icon">🔍</span>
            <input className="search-bar__input" type="text" placeholder="Search files and documents..."
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            <span className="search-bar__hint">{lastUpdated ? `↻ \${lastUpdated}` : ''}</span>
          </div>
        </div>
        <div className="file-list" id="fileList">
          {filteredFiles.length === 0 ? (
            <div className="empty-state" style={{ padding: '40px', fontSize: '13px' }}>
              <div className="empty-state__title">{searchQuery ? `No results for "${searchQuery}"` : 'No files available'}</div>
              <div className="empty-state__sub">Try a different search term or refresh to check for new files</div>
              <button className="empty-state__action" onClick={fetchData}>↻ Refresh</button>
            </div>
          ) : filteredFiles.map((f, i) => (
            <div key={f.filename}
              className={`file-list-item ${activeFile === f.filename ? 'file-list-item--selected' : ''}`}
              onClick={() => handleSelectFile(f.filename)}
              style={{ animationDelay: `${0.05 + i * 0.05}s` }}>
              <span className="file-list-item__icon">{getFileIcon(f.filename)}</span>
              <div className="file-list-item__info">
                <div className="file-list-item__title">{f.filename}</div>
                <div className="file-list-item__meta">{formatSize(f.size)}</div>
              </div>
              <span className="file-list-item__date">{formatDate(f.last_modified)}</span>
            </div>
          ))}
        </div>
      </main>

      <aside className="preview-panel" style={{ gridArea: 'preview', overflowY: 'auto', borderLeft: 'var(--border-thin)', background: 'var(--bg-surface)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="preview-panel__label">Preview</div>
        {!activeFile ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: '13px' }}>
            Select a file to preview
          </div>
        ) : loadingContent ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div className="spinner" style={{ width: '24px', height: '24px', border: '2px solid var(--border-default)', borderTopColor: 'var(--accent-purple)', borderRadius: '50%', animation: 'spin .6s linear infinite', margin: '0 auto 12px' }}></div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Loading...</div>
          </div>
        ) : (
          <>
            <div className="preview-panel__title" id="previewTitle">{fileContent?.filename || activeFile}</div>
            <div className="preview-panel__meta">
              <div className="preview-panel__meta-item">Size: <span className="preview-panel__meta-value">{formatSize(fileContent?.size || 0)}</span></div>
              <div className="preview-panel__meta-item">Modified: <span className="preview-panel__meta-value">{formatDate(fileContent?.last_modified || '')}</span></div>
            </div>
            <div className="preview-content">
              {fileContent?.content ? (
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--mono)', fontSize: '11px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                  {fileContent.content}
                </pre>
              ) : (
                <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Empty file</div>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
