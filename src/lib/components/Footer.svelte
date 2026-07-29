<script lang="ts">
  const year = new Date().getFullYear();
</script>

<footer class="bg-slate-900 py-12 mt-auto">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 class="text-white text-lg font-bold mb-4">ClassRoots Edu</h3>
        <p class="text-slate-400 text-sm">Empowering the next generation of education through AI and robust digital infrastructure.</p>
      </div>
      <div>
        <h3 class="text-white text-lg font-bold mb-4">Links</h3>
        <ul class="space-y-2">
          <li><a href="/about" class="text-slate-400 hover:text-white text-sm">About Us</a></li>
          <li><a href="/services" class="text-slate-400 hover:text-white text-sm">Services</a></li>
          <li><a href="/contact" class="text-slate-400 hover:text-white text-sm">Contact</a></li>
        </ul>
      </div>
      <div>
        <h3 class="text-white text-lg font-bold mb-4">Legal</h3>
        <ul class="space-y-2">
          <li><a href="/legal/privacy" class="text-slate-400 hover:text-white text-sm">Privacy Policy</a></li>
          <li><a href="/legal/terms" class="text-slate-400 hover:text-white text-sm">Terms of Service</a></li>
        </ul>
      </div>
    </div>
    <div class="mt-8 border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
      <p class="text-slate-400 text-sm">&copy; {year} ClassRoots Edu. All rights reserved.</p>
      <p class="text-slate-400 text-sm mt-2 md:mt-0"><a href="mailto:devs@classrootsedu.com" class="hover:text-white">devs@classrootsedu.com</a></p>
    </div>
  </div>
</footer>
