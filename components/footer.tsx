export function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Block Transportation LLC</p>
          <p className="mt-1">Interstate Motor Carrier</p>
        </div>
      </div>
    </footer>
  )
}
