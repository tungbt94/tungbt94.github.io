module.exports = {
  title: 'tungbt94 blog',
  description: 'Everything I want to share',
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
          '/post/clear-cache-midasprotocol',
          '/post/type-in-js',
          '/post/optimize-image-2',
          '/post/optimize-image-3',
          '/post/lazy-img-in-vue-with-lozad',
          '/post/sync-value-vue-component',
          '/post/lazy-load-component-vue',
          '/post/how-to-keep-reading',
          '/post/vsf-custom-theme.md',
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
          '/til/count-all-the-times-things-appear-in-a-list.md',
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
