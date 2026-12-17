// Entrada do empacotamento do three.js (somente as classes que o site usa). Gera window.T3.
// Uso: ferramentas/construir_three.sh  ->  src/vendor/three-mini.js
import {
  WebGLRenderer, WebGLRenderTarget, DepthTexture, Scene, PerspectiveCamera, OrthographicCamera,
  Mesh, Group, BufferGeometry, BufferAttribute, Color, Vector2, Vector3, Matrix4, Quaternion, Euler,
  MeshLambertMaterial, MeshBasicMaterial, ShaderMaterial, DirectionalLight, HemisphereLight, AmbientLight, FogExp2, Fog,
  BoxGeometry, CylinderGeometry, ConeGeometry, IcosahedronGeometry, OctahedronGeometry, DodecahedronGeometry,
  TetrahedronGeometry, SphereGeometry, PlaneGeometry, CircleGeometry,
  HalfFloatType, FloatType, UnsignedByteType, UnsignedIntType, LinearFilter, NearestFilter, LinearMipmapLinearFilter,
  RGBAFormat, DepthFormat, BackSide, FrontSide, DoubleSide, PCFSoftShadowMap, PCFShadowMap, CustomBlending, NoBlending, AddEquation,
  OneFactor, ZeroFactor, NoToneMapping, SRGBColorSpace, LinearSRGBColorSpace, ClampToEdgeWrapping, MathUtils, REVISION
} from 'three';
window.T3 = {
  WebGLRenderer, WebGLRenderTarget, DepthTexture, Scene, PerspectiveCamera, OrthographicCamera,
  Mesh, Group, BufferGeometry, BufferAttribute, Color, Vector2, Vector3, Matrix4, Quaternion, Euler,
  MeshLambertMaterial, MeshBasicMaterial, ShaderMaterial, DirectionalLight, HemisphereLight, AmbientLight, FogExp2, Fog,
  BoxGeometry, CylinderGeometry, ConeGeometry, IcosahedronGeometry, OctahedronGeometry, DodecahedronGeometry,
  TetrahedronGeometry, SphereGeometry, PlaneGeometry, CircleGeometry,
  HalfFloatType, FloatType, UnsignedByteType, UnsignedIntType, LinearFilter, NearestFilter, LinearMipmapLinearFilter,
  RGBAFormat, DepthFormat, BackSide, FrontSide, DoubleSide, PCFSoftShadowMap, PCFShadowMap, CustomBlending, NoBlending, AddEquation,
  OneFactor, ZeroFactor, NoToneMapping, SRGBColorSpace, LinearSRGBColorSpace, ClampToEdgeWrapping, MathUtils, REVISION
};
