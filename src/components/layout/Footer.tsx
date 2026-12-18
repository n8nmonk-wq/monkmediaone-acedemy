const Footer = () => {
  return (
    <footer>
      <div className='text-muted-foreground mx-auto flex size-full max-w-360 items-center justify-between gap-3 px-4 py-3 text-sm max-sm:flex-col sm:px-6'>
        <p>© {new Date().getFullYear()} Monk Media One Academy</p>
        <p className='max-sm:hidden'>Admin built on AdminCN (MIT) by shadcn/studio</p>
      </div>
    </footer>
  )
}

export default Footer
