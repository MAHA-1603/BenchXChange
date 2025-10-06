import React, { useState } from 'react';
import { FaEdit, FaTrash, FaSearch } from 'react-icons/fa';
import postStyles from './MyPosts.module.scss';
import searchStyles from './SearchPage.module.scss';

const API_BASE = 'http://localhost:5000';

const SearchPage = () => {
  const [activeTab, setActiveTab] = useState('supply');
  const [query1, setQuery1] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // --- For inline edit popup ---
  const [editingPostId, setEditingPostId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const normalizeResponse = async (res) => {
    const text = await res.text().catch(() => null);
    if (!text) return [];
    try {
      const body = JSON.parse(text);
      if (Array.isArray(body)) return body;
      if (Array.isArray(body.data)) return body.data;
      if (Array.isArray(body.results)) return body.results;
      const arr = Object.values(body).find((v) => Array.isArray(v));
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      // not JSON
      return [];
    }
  };

  const fetchEndpoint = async (endpoint, token) => {
    try {
      const res = await fetch(endpoint, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) {
        console.warn('Non-ok response for', endpoint, res.status);
        return [];
      }
      return await normalizeResponse(res);
    } catch (err) {
      console.error('Fetch error for', endpoint, err);
      return [];
    }
  };

  // client-side filters (fallback)
  const filterLocalSupply = (posts, q) => {
    const s = q.toLowerCase();
    return posts.filter((p) => {
      const title = (p.title || p.resourceName || '').toLowerCase();
      const desc = (p.description || '').toLowerCase();
      const loc = (p.location || '').toLowerCase();
      const skills = (p.skills || []).join(' ').toLowerCase();
      return title.includes(s) || desc.includes(s) || loc.includes(s) || skills.includes(s);
    });
  };

  const filterLocalDemand = (posts, q) => {
    const s = q.toLowerCase();
    return posts.filter((p) => {
      const job = (p.jobTitle || '').toLowerCase();
      const desc = (p.jobDescription || '').toLowerCase();
      const loc = (p.location || '').toLowerCase();
      const skills = (p.skills || []).join(' ').toLowerCase();
      return job.includes(s) || desc.includes(s) || loc.includes(s) || skills.includes(s);
    });
  };

  // ---- FIXED: always fetch all and filter locally (backend doesn't have /search) ----
  const handleSearch = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const query = (query1 || '').trim();
    setError('');
    setResults([]);
    setHasSearched(true);

    if (!query) {
      setError('Please enter a search term.');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token') || '';
      if (activeTab === 'supply') {
        // fetch all supply posts then filter client side
        const all = await fetchEndpoint(`${API_BASE}/bench/bench`, token);
        const filtered = filterLocalSupply(all, query);
        setResults(filtered);
      } else {
        // fetch all demand posts then filter client side
        const all = await fetchEndpoint(`${API_BASE}/seeker/getall`, token);
        const filtered = filterLocalDemand(all, query);
        setResults(filtered);
      }
    } catch (err) {
      console.error('Search failed:', err);
      setError('Search failed. Check console/network for details.');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setResults([]);
    setQuery1('');
    setHasSearched(false);
    setError('');
    // close any open editor
    setEditingPostId(null);
    setEditForm({});
  };

  // --- helpers to try multiple candidate endpoints (helps when backend uses different route patterns) ---
  const buildCandidates = (type, action, id) => {
    // type: 'supply'|'demand'  action: 'update'|'delete'|'get'
    const c = [];
    if (type === 'supply') {
      // common patterns observed for this project
      if (action === 'get') {
        c.push(`${API_BASE}/bench/bench/${id}`);
        c.push(`${API_BASE}/bench/${id}`);
      } else if (action === 'update') {
        c.push(`${API_BASE}/bench/update/${id}`);
        c.push(`${API_BASE}/bench/bench/${id}`);
        c.push(`${API_BASE}/bench/${id}`);
      } else if (action === 'delete') {
        c.push(`${API_BASE}/bench/delete/${id}`);
        c.push(`${API_BASE}/bench/bench/${id}`);
        c.push(`${API_BASE}/bench/${id}`);
      }
    } else {
      // demand / seeker
      if (action === 'get') {
        c.push(`${API_BASE}/seeker/${id}`);
        c.push(`${API_BASE}/seeker/seeker/${id}`);
      } else if (action === 'update') {
        c.push(`${API_BASE}/seeker/update/${id}`);
        c.push(`${API_BASE}/seeker/${id}`);
        c.push(`${API_BASE}/seeker/seeker/${id}`);
      } else if (action === 'delete') {
        c.push(`${API_BASE}/seeker/delete/${id}`);
        c.push(`${API_BASE}/seeker/${id}`);
        c.push(`${API_BASE}/seeker/seeker/${id}`);
      }
    }
    return c;
  };

  const trySequentialRequests = async (method, urls, options = {}) => {
    let lastErr = null;
    let lastRes = null;
    for (const url of urls) {
      try {
        const res = await fetch(url, {
          method,
          headers: options.headers || {},
          body: options.body || undefined,
        });
        lastRes = res;
        if (res.ok) return { res, url };
        // if 404/500 try next candidate
        console.warn(`Request ${method} ${url} returned status ${res.status}`);
      } catch (err) {
        lastErr = err;
        console.warn(`Request ${method} ${url} failed:`, err);
      }
    }
    return { res: lastRes, error: lastErr };
  };

  const parseJsonSafe = async (res) => {
    if (!res) return null;
    const txt = await res.text().catch(() => null);
    if (!txt) return null;
    try {
      return JSON.parse(txt);
    } catch (e) {
      return null;
    }
  };

  // --- Edit/Delete handlers ---
  // open popup and prepare editForm (convert skills array -> comma string)
  const handleEditClick = (post, type) => {
    const copy = { ...post };
    if (Array.isArray(copy.skills)) copy.skills = copy.skills.join(', ');
    copy.type = type; // 'supply' or 'demand'
    setEditingPostId(post._id);
    setEditForm(copy);
  };

  const handleCancel = () => {
    setEditingPostId(null);
    setEditForm({});
  };

  const handleSave = async () => {
    if (!editForm || !editForm._id) return;
    try {
      const token = localStorage.getItem('token') || '';
      // prepare payload copy and convert skills string back to array
      const payload = { ...editForm };
      delete payload.type; // backend doesn't expect 'type'
      if (typeof payload.skills === 'string') {
        payload.skills = payload.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }

      // pick candidate endpoints and try sequentially
      const candidates = buildCandidates(editForm.type, 'update', editForm._id);
      const headers = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };

      const { res, url, error } = await trySequentialRequests('PUT', candidates, {
        headers,
        body: JSON.stringify(payload),
      });

      if (res && res.ok) {
        const parsed = await parseJsonSafe(res);
        // backend might return updated object in various shapes
        let updated = null;
        if (parsed) {
          updated = parsed.data || parsed.updated || parsed.updatedDoc || parsed || null;
          // if parsed is an array or wrapper, try to pick object
          if (Array.isArray(updated)) updated = updated[0] || null;
        }

        if (!updated) {
          // fallback: use payload merged with existing post data
          updated = { ...payload, _id: editForm._id };
        }

        // make sure skills is array for UI rendering
        if (typeof updated.skills === 'string') {
          updated.skills = updated.skills.split(',').map((s) => s.trim()).filter(Boolean);
        }

        // update local state (replace updated post)
        setResults((prev) => prev.map((p) => (p._id === updated._id ? { ...p, ...updated } : p)));

        alert('Post updated successfully!');
        setEditingPostId(null);
        setEditForm({});
        return;
      }

      // if we reach here update failed
      console.error('Update failed', res, error);
      const parsedErr = await parseJsonSafe(res);
      alert((parsedErr && (parsedErr.message || parsedErr.error)) || `Update failed (tried: ${candidates.join(', ')})`);
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save changes — check console for details.');
    }
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      const token = localStorage.getItem('token') || '';
      const candidates = buildCandidates(type, 'delete', id);
      const { res, url, error } = await trySequentialRequests('DELETE', candidates, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (res && (res.ok || res.status === 204)) {
        // remove from state immediately
        setResults((prev) => prev.filter((p) => p._id !== id));
        alert('Post deleted successfully!');
        // close editor if it was open for this post
        if (editingPostId === id) {
          setEditingPostId(null);
          setEditForm({});
        }
        return;
      }

      console.error('Delete failed', res, error);
      const parsedErr = await parseJsonSafe(res);
      alert((parsedErr && (parsedErr.message || parsedErr.error)) || `Delete failed (tried: ${candidates.join(', ')})`);
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete post — check console for details.');
    }
  };

  // --- Render post card with inline edit ---
  const renderPostCard = (post, idx) => {
    const isSupply = activeTab === 'supply';
    return (
      <div key={post._id || idx} className={postStyles.postCard} style={{ animationDelay: `${0.2 + idx * 0.05}s` }}>
        {isSupply ? (
          <>
            <h3>{post.title || post.resourceName || 'Untitled'}</h3>
            <p>{post.experience ? `${post.experience} experience` : 'Experience: N/A'}</p>

            <div className={postStyles.skills}>
              {post.skills?.map((skill, i) => (
                <span key={i} className={postStyles.skillTag}>{skill}</span>
              ))}
            </div>

            {post.description && <p className={postStyles.description}>{post.description}</p>}

            <p>{(post.availability || 'N/A')} {post.location ? `| ${post.location}` : ''}</p>
            {post.noticePeriod && <p><span>Notice:</span> {post.noticePeriod}</p>}
            {post.durationPreferred && <p><span>Duration:</span> {post.durationPreferred}</p>}
            {post.budget && <p><span>Budget:</span> {post.budget}</p>}
          </>
        ) : (
          <>
            <h3>{post.jobTitle || 'Untitled'}</h3>
            <p><span>Experience:</span> {post.experienceRequired || 'N/A'}</p>
            <p><span>Location:</span> {post.location || 'N/A'}</p>

            <div className={postStyles.skills}>
              {post.skills?.map((skill, i) => (
                <span key={i} className={postStyles.skillTag}>{skill}</span>
              ))}
            </div>

            {post.jobDescription && <p className={postStyles.description}>{post.jobDescription}</p>}
            {post.contractType && <p><span>Contract:</span> {post.contractType}</p>}
            {post.budget && <p><span>Budget:</span> {post.budget}</p>}
            {post.availability && <p><span>Availability:</span> {post.availability}</p>}
            {post.duration && <p><span>Duration:</span> {post.duration}</p>}
          </>
        )}

        <div className={postStyles.actions}>
          <button
            type="button"
            onClick={() => handleEditClick(post, isSupply ? 'supply' : 'demand')}
            className={`${postStyles.actionButton} ${postStyles.edit}`}
          >
            <FaEdit />
          </button>
          <button
            type="button"
            onClick={() => handleDelete(post._id, isSupply ? 'supply' : 'demand')}
            className={`${postStyles.actionButton} ${postStyles.deleteButton}`}
          >
            <FaTrash />
          </button>
        </div>

        {/* Inline popup editor (shown inside the card) */}
        {editingPostId === post._id && (
          <div
            className={searchStyles.popup}
            style={{
              marginTop: 12,
              padding: 12,
              borderRadius: 8,
              background: '#fff',
              boxShadow: '0 6px 24px rgba(0,0,0,0.12)',
            }}
          >
            <h4 style={{ marginTop: 0 }}>Edit Post</h4>

            {/* Supply-specific fields */}
            {post && (post.resourceName || post.title || isSupply) && editForm && editForm.type === 'supply' && (
              <>
                <input
                  type="text"
                  value={editForm.title || editForm.resourceName || ''}
                  placeholder="Title / Resource"
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value, resourceName: e.target.value })}
                  style={{ width: '100%', marginBottom: 8, padding: 8 }}
                />
                <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={editForm.experience || ''}
                    placeholder="Experience"
                    onChange={(e) => setEditForm({ ...editForm, experience: e.target.value })}
                    style={{ flex: 1, minWidth: 180, padding: 8 }}
                  />
                  <input
                    type="text"
                    value={editForm.location || ''}
                    placeholder="Location"
                    onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                    style={{ flex: 1, minWidth: 180, padding: 8 }}
                  />
                </div>

                <input
                  type="text"
                  value={editForm.skills || ''}
                  placeholder="Skills (comma separated)"
                  onChange={(e) => setEditForm({ ...editForm, skills: e.target.value })}
                  style={{ width: '100%', marginBottom: 8, padding: 8 }}
                />

                <textarea
                  value={editForm.description || ''}
                  placeholder="Description"
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  style={{ width: '100%', minHeight: 100, padding: 8, marginBottom: 8 }}
                />

                <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={editForm.availability || ''}
                    placeholder="Availability"
                    onChange={(e) => setEditForm({ ...editForm, availability: e.target.value })}
                    style={{ flex: 1, minWidth: 160, padding: 8 }}
                  />
                  <input
                    type="text"
                    value={editForm.noticePeriod || ''}
                    placeholder="Notice Period"
                    onChange={(e) => setEditForm({ ...editForm, noticePeriod: e.target.value })}
                    style={{ flex: 1, minWidth: 160, padding: 8 }}
                  />
                  <input
                    type="text"
                    value={editForm.durationPreferred || ''}
                    placeholder="Duration Preferred"
                    onChange={(e) => setEditForm({ ...editForm, durationPreferred: e.target.value })}
                    style={{ flex: 1, minWidth: 160, padding: 8 }}
                  />
                  <input
                    type="text"
                    value={editForm.budget || ''}
                    placeholder="Budget"
                    onChange={(e) => setEditForm({ ...editForm, budget: e.target.value })}
                    style={{ flex: 1, minWidth: 160, padding: 8 }}
                  />
                </div>
              </>
            )}

            {/* Demand-specific fields */}
            {editForm && editForm.type === 'demand' && (
              <>
                <input
                  type="text"
                  value={editForm.jobTitle || ''}
                  placeholder="Job Title"
                  onChange={(e) => setEditForm({ ...editForm, jobTitle: e.target.value })}
                  style={{ width: '100%', marginBottom: 8, padding: 8 }}
                />

                <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={editForm.experienceRequired || ''}
                    placeholder="Experience Required"
                    onChange={(e) => setEditForm({ ...editForm, experienceRequired: e.target.value })}
                    style={{ flex: 1, minWidth: 180, padding: 8 }}
                  />
                  <input
                    type="text"
                    value={editForm.location || ''}
                    placeholder="Location"
                    onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                    style={{ flex: 1, minWidth: 180, padding: 8 }}
                  />
                </div>

                <input
                  type="text"
                  value={editForm.skills || ''}
                  placeholder="Skills (comma separated)"
                  onChange={(e) => setEditForm({ ...editForm, skills: e.target.value })}
                  style={{ width: '100%', marginBottom: 8, padding: 8 }}
                />

                <textarea
                  value={editForm.jobDescription || ''}
                  placeholder="Job Description"
                  onChange={(e) => setEditForm({ ...editForm, jobDescription: e.target.value })}
                  style={{ width: '100%', minHeight: 100, padding: 8, marginBottom: 8 }}
                />

                <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={editForm.contractType || ''}
                    placeholder="Contract Type"
                    onChange={(e) => setEditForm({ ...editForm, contractType: e.target.value })}
                    style={{ flex: 1, minWidth: 160, padding: 8 }}
                  />
                  <input
                    type="text"
                    value={editForm.budget || ''}
                    placeholder="Budget"
                    onChange={(e) => setEditForm({ ...editForm, budget: e.target.value })}
                    style={{ flex: 1, minWidth: 160, padding: 8 }}
                  />
                  <input
                    type="text"
                    value={editForm.availability || ''}
                    placeholder="Availability"
                    onChange={(e) => setEditForm({ ...editForm, availability: e.target.value })}
                    style={{ flex: 1, minWidth: 160, padding: 8 }}
                  />
                  <input
                    type="text"
                    value={editForm.duration || ''}
                    placeholder="Duration"
                    onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
                    style={{ flex: 1, minWidth: 160, padding: 8 }}
                  />
                </div>
              </>
            )}

            <div className={searchStyles.popupActions} style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 12 }}>
              <button type="button" onClick={handleSave} style={{ padding: '8px 14px' }}>Save</button>
              <button type="button" onClick={handleCancel} style={{ padding: '8px 14px' }}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={searchStyles.searchContainer}>
      <div className={searchStyles.tabs}>
        <button onClick={() => handleTabChange('supply')} className={activeTab === 'supply' ? searchStyles.active : ''}>
          Find Talent (Supply)
        </button>
        <button onClick={() => handleTabChange('demand')} className={activeTab === 'demand' ? searchStyles.active : ''}>
          Find Projects (Demand)
        </button>
      </div>

      <form onSubmit={handleSearch} className={searchStyles.searchForm}>
        <FaSearch className={searchStyles.searchIcon} />
        <input
          type="text"
          value={query1}
          onChange={(e) => setQuery1(e.target.value)}
          placeholder={
            activeTab === 'supply'
              ? "Search by title or skill or location..."
              : "Search by job title or skills..."
          }
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div className={postStyles.postsContainer}>
        {error && <p className={postStyles.error}>{error}</p>}
        {!loading && hasSearched && results.length === 0 && (
          <p className={postStyles.noResults}>No posts found.</p>
        )}
        {results.length > 0 && (
          <div className={postStyles.postsGrid}>
            {results.map((p, i) => renderPostCard(p, i))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;