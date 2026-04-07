// 平滑滾動至陣容區塊
function scrollToLineup() {
    document.getElementById('lineup-section').scrollIntoView({ behavior: 'smooth' });
}

// 渲染歌手卡片
function renderArtists(filterDate = 'all') {
    const grid = document.getElementById('artist-grid');
    grid.innerHTML = '';

    const filteredData = filterDate === 'all' 
        ? festivalData 
        : festivalData.filter(artist => artist.date.includes(filterDate.split(' ')[0]));

    filteredData.forEach(artist => {
        const card = document.createElement('div');
        card.className = 'artist-card glass';

        let songsHtml = artist.songs.map(song => `
            <li>
                <a href="${song.url}" target="_blank" rel="noopener noreferrer" class="song-link">
                    ${song.title}
                </a>
            </li>
        `).join('');

        card.innerHTML = `
            <div class="card-content">
                <span class="date-badge">${artist.date}</span>
                <h3 class="artist-name">${artist.name}</h3>
                <p class="artist-genre">${artist.genre}</p>
                <div class="songs-container">
                    <h4 style="margin-bottom: 10px; font-size: 0.9rem; color: var(--accent-blue);">🎵 必聽精選</h4>
                    <ul class="songs-list">
                        ${songsHtml}
                    </ul>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 設定分類按鈕監聽器
function setupTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            // 更新狀態
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            
            // 重新渲染
            const filter = e.target.getAttribute('data-filter');
            renderArtists(filter);
        });
    });
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderArtists('all');
    setupTabs();
});
