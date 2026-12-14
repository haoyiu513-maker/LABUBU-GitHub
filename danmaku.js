// Edit comments.json to change the selected comments. Keep these as supplied excerpts.
// This module runs independently of the WebGL viewer.
const overlay = document.getElementById('danmaku');
const toggle = document.getElementById('danmaku-toggle');
const transcript = document.getElementById('comment-list');

async function setupDanmaku() {
  const response = await fetch('./comments.json');
  if (!response.ok) throw new Error('Could not load comments.json');
  const comments = await response.json();
  if (!Array.isArray(comments) || !comments.length || comments.some(item => typeof item.text !== 'string')) {
    throw new Error('comments.json must contain a nonempty array of text comments.');
  }
  const laneCount = Math.min(4, comments.length);
  for (const comment of comments) {
    const item = document.createElement('li');
    item.textContent = comment.text;
    item.lang = 'zh-Hans';
    transcript.append(item);
  }
  for (let laneIndex = 0; laneIndex < laneCount; laneIndex++) {
    const lane = document.createElement('div');
    lane.className = 'danmaku-lane';
    lane.style.setProperty('--lane-top', ['3%', '18%', '68%', '85%'][laneIndex]);
    lane.style.setProperty('--duration', `${32 + laneIndex * 5}s`);
    const track = document.createElement('div');
    track.className = 'danmaku-track';
    const group = document.createElement('div');
    group.className = 'danmaku-group';
    comments.filter((_, index) => index % laneCount === laneIndex).forEach(comment => {
      const bubble = document.createElement('span');
      bubble.className = 'danmaku-comment';
      bubble.textContent = comment.text;
      bubble.lang = 'zh-Hans';
      group.append(bubble);
    });
    // Identical adjacent groups make the CSS loop seamless. Each row has one speed.
    track.append(group, group.cloneNode(true));
    lane.append(track);
    overlay.append(lane);
  }
  let visible = true;
  toggle.addEventListener('click', () => {
    visible = !visible;
    overlay.hidden = !visible;
    toggle.textContent = visible ? '隱藏彈幕' : '顯示彈幕';
    toggle.setAttribute('aria-pressed', String(visible));
  });
  document.addEventListener('visibilitychange', () => overlay.classList.toggle('is-paused', document.hidden));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      overlay.classList.toggle('is-offscreen', !entry.isIntersecting);
    }).observe(overlay);
  }
}
setupDanmaku().catch(error => {
  console.error('Danmaku:', error);
  overlay.hidden = true;
  toggle.disabled = true;
  toggle.textContent = '彈幕載入失敗';
  transcript.textContent = '留言暫時未能載入，請確認 comments.json 與 HTML 放在同一資料夾。';
});
