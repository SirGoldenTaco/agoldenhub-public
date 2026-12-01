<!-- the small turning ring beside "Starting…" -->
<i class="spin"></i>

<style>
  .spin {
    display: inline-block;
    width: 12px;
    height: 12px;
    border: 2px solid var(--gold);
    border-right-color: transparent;
    border-radius: 50%;
    animation: agspin 0.8s linear infinite;
    vertical-align: -1px;
    margin-right: 5px;
  }
  @keyframes agspin {
    to {
      transform: rotate(360deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .spin {
      animation: none;
    }
  }
</style>
