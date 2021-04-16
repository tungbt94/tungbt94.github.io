module.exports = {
  title: 'tungbt94 blog',
  description: 'Everything I want to share',
  head: [
    ['link', { rel: 'icon', href: './avatar.jpg' }],
    ['link', { rel: 'manifest', href: './manifest.json' }],
    ['meta', { name: 'theme-color', content: '#3eaf7c' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
    ['link', { rel: 'apple-touch-icon', href: './avatar.jpg' }],
    ['link', { rel: 'mask-icon', href: './avatar.jpg', color: '#3eaf7c' }],
    ['meta', { name: 'msapplication-TileImage', content: './avatar.jpg' }],
    ['meta', { name: 'msapplication-TileColor', content: '#000000' }],
    ['script', { src: 'https://unpkg.com/thesemetrics@latest', async: ''}],
  ],
  plugins: [
    [
      '@vuepress/pwa',
      {
        serviceWorker: true,
        updatePopup: true
      }
    ],
    [
      '@vuepress/google-analytics',
      {
        'ga': 'G-FXT0PFD20N'
      }
    ]
  ],
  themeConfig: {
    nav: [
      { text: 'Trang chủ', link: '/' },
      { text: 'Các bài viết', link: '/post/' },
      { text: 'Về tôi', link: '/about/' },
    ],
    sidebar: [
      {
        title: 'Các bài viết',
        collapsable: true,
        children: [
          '/post/optimize-image-in-reply-block',
          '/post/type-in-js',
          '/post/optimize-image-2',
          '/post/optimize-image-3',
          '/post/lazy-img-in-vue-with-lozad',
          '/post/sync-value-vue-component',
          '/post/lazy-load-component-vue',
          '/post/how-to-keep-reading',
          '/post/vsf-custom-theme',
          '/post/benefit-of-offline'
        ]
      },
      {
        title: 'til',
        collapsable: true,
        children: [
          '/til/remove-duplicate-array-js',
          '/til/import-file-to-colab',
          '/til/array-as-function-argument',
          '/til/web-dev',
          '/til/check-valid-date',
          '/til/working-with-non-default-ssh-key-pair-paths',
          '/til/nuxt-router-error',
          '/til/count-all-the-times-things-appear-in-a-list',
          '/til/tmux-trick',
          '/til/alias',
          '/til/switch-env'
        ]
      },
      {
        title: 'Về tôi',
        collapsable: false,
        children: [
          '/about/',
          '/about/chuyen-hackathon',
        ]
      }
    ],
  }
}
