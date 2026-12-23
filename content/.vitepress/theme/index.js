import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import YouTube from './components/YouTube.vue'
import BumpsImage from './components/BumpsImage.vue'
import DynamicTOC from './components/DynamicTOC.vue'
import BumpsVideo from './components/BumpsVideo.vue'
import BumpsAudio from './components/BumpsAudio.vue'
import SCurveDiagram from './components/SCurveDiagram.vue'
import TripleDiamondDiagram from './components/TripleDiamondDiagram.vue'
import ProofOfProblem from './components/ProofOfProblem.vue'
import SystemContextDiagram from './components/SystemContextDiagram.vue'
import OvershootCollapseDiagram from './components/OvershootCollapseDiagram.vue'
import MermaidDiagram from './components/MermaidDiagram.vue'
import ContactCards from './components/ContactCards.vue'
import BumpsIcon from './components/BumpsIcon.vue'
import DynamicLandscape from './components/DynamicLandscape.vue'
import ShareableQuote from './components/ShareableQuote.vue'
import GlossaryExplorer from './components/GlossaryExplorer.vue'
import IllustrationsGallery from './components/IllustrationsGallery.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: Layout,
  enhanceApp({ app }) {
    app.component('YouTube', YouTube)
    app.component('BumpsImage', BumpsImage)
    app.component('DynamicTOC', DynamicTOC)
    app.component('BumpsVideo', BumpsVideo)
    app.component('BumpsAudio', BumpsAudio)
    app.component('SCurveDiagram', SCurveDiagram)
    app.component('TripleDiamondDiagram', TripleDiamondDiagram)
    app.component('ProofOfProblem', ProofOfProblem)
    app.component('SystemContextDiagram', SystemContextDiagram)
    app.component('OvershootCollapseDiagram', OvershootCollapseDiagram)
    app.component('MermaidDiagram', MermaidDiagram)
    app.component('ContactCards', ContactCards)
    app.component('BumpsIcon', BumpsIcon)
    app.component('DynamicLandscape', DynamicLandscape)
    app.component('ShareableQuote', ShareableQuote)
    app.component('GlossaryExplorer', GlossaryExplorer)
    app.component('IllustrationsGallery', IllustrationsGallery)
  }
}
