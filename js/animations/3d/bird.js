// Bird: it flies past the camera, and the model has to ignore it
import { ConeGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry } from '../../vendor/three.min.js';
import { block } from './builder.js';

export function createBird() {
  const feathers = new MeshStandardMaterial({ color: '#f1f4f8', roughness: 0.8 });
  const dark = new MeshStandardMaterial({ color: '#4a5363', roughness: 0.8 });
  const beak = new MeshStandardMaterial({ color: '#f0a030', roughness: 0.6 });

  const place = new Group();
  place.scale.setScalar(1.3);
  const body = new Mesh(new SphereGeometry(0.1, 18, 12), feathers);
  body.scale.set(2, 0.8, 0.75);
  const head = new Mesh(new SphereGeometry(0.06, 14, 10), feathers);
  head.position.set(0.21, 0, 0.045);
  const mouth = new Mesh(new ConeGeometry(0.02, 0.08, 8).rotateZ(-Math.PI / 2), beak);
  mouth.position.set(0.3, 0, 0.04);
  const tail = new Mesh(block([-0.36, -0.16], [-0.055, 0.055], [-0.008, 0.012]), dark);
  place.add(body, head, mouth, tail);

  const wings = [1, -1].map((side) => {
    const wing = new Group();
    const inner = new Mesh(
      block(
        [-0.09, 0.09],
        [0, side * 0.24].sort((a, b) => a - b),
        [-0.007, 0.007],
        0.006,
      ),
      feathers,
    );
    const tip = new Mesh(
      block(
        [-0.085, 0.04],
        [side * 0.23, side * 0.46].sort((a, b) => a - b),
        [-0.006, 0.006],
        0.005,
      ),
      dark,
    );
    wing.add(inner, tip);
    place.add(wing);
    return { wing, side };
  });

  function fly([x, y, z], time) {
    place.position.set(x, y, z + 0.05 * Math.sin(time * 9));
    place.rotation.z = Math.PI;
    wings.forEach(({ wing, side }) => {
      wing.rotation.x = side * (0.15 + 0.65 * Math.sin(time * 17));
    });
  }
  const reach = [
    [0.32, 0, 0.04],
    [-0.36, 0, 0],
    [0, 0.46, 0],
    [0, -0.46, 0],
    [0, 0, 0.2],
    [0, 0, -0.12],
  ];
  return { place, fly, reach };
}
