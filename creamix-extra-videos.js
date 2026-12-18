/* CREAMIX STUDIO — дополнительные видео: выступление и «Снег на капюшоне».
   Подключать ПОСЛЕ creamix-studio-videos.js. */
(() => {
  const init = () => {
    const section = document.getElementById('studio-behind-scenes');
    const grid = section?.querySelector('.creamix-video-grid');
    if (!grid || document.getElementById('creamix-stage-performance')) return;

    const heading = section.querySelector('h2');
    const eyebrow = section.querySelector('.eyebrow');
    if (heading) heading.textContent = 'Студия и сцена';
    if (eyebrow) eyebrow.textContent = 'Видеомоменты';

    grid.insertAdjacentHTML('beforeend', `
      <figure class="creamix-video-card" id="creamix-stage-performance">
        <video controls playsinline preload="none"
               poster="creamix-stage-performance.jpg"
               aria-label="Выступление на сцене">
          <source src="creamix-stage-performance.mp4" type="video/mp4">
          Ваш браузер не поддерживает видео.
        </video>
        <figcaption>Выступление на сцене</figcaption>
      </figure>
      <figure class="creamix-video-card" id="creamix-sneg-kapushone">
        <video controls playsinline preload="none"
               poster="creamix-sneg-kapushone.jpg"
               aria-label="Снег на капюшоне — видео">
          <source src="creamix-sneg-kapushone.mp4" type="video/mp4">
          Ваш браузер не поддерживает видео.
        </video>
        <figcaption>«Снег на капюшоне»</figcaption>
      </figure>
      <figure class="creamix-video-card" id="creamix-studio-0277">
        <video controls playsinline preload="none"
               poster="creamix-studio-0277.jpg"
               aria-label="Записываем демо дома">
          <source src="creamix-studio-0277.mp4" type="video/mp4">
          Ваш браузер не поддерживает видео.
        </video>
        <figcaption>Записываем демо дома</figcaption>
      </figure>
      <figure class="creamix-video-card" id="creamix-concert-1861">
        <video controls playsinline preload="none"
               poster="creamix-concert-1861.jpg"
               aria-label="Кадры с концерта">
          <source src="creamix-concert-1861.mp4" type="video/mp4">
          Ваш браузер не поддерживает видео.
        </video>
        <figcaption>Кадры с концерта</figcaption>
      </figure>
    `);

    grid.querySelectorAll('#creamix-stage-performance video, #creamix-sneg-kapushone video, #creamix-studio-0277 video, #creamix-concert-1861 video')
      .forEach(video => video.addEventListener('play', () => {
        document.querySelectorAll('audio,video').forEach(other => {
          if (other !== video) other.pause();
        });
      }));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
