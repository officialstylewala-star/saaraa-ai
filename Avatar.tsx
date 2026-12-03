import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Environment } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
function Head({speaking}:{speaking:boolean}){const group=useRef<THREE.Group>(null);const mouth=useRef<THREE.Mesh>(null);useFrame((s)=>{if(group.current){group.current.rotation.y=Math.sin(s.clock.elapsedTime*.45)*.09;group.current.rotation.x=Math.sin(s.clock.elapsedTime*.7)*.025;}if(mouth.current){const scale=speaking?(.45+Math.abs(Math.sin(s.clock.elapsedTime*12))*.9):.3;mouth.current.scale.y=scale;}});return <group ref={group} position={[0,.1,0]}>
  <mesh position={[0,.15,0]} scale={[.83,1.05,.72]}><sphereGeometry args={[1,48,48]}/><meshStandardMaterial color="#e8c2b4" roughness={.48}/></mesh>
  <mesh position={[0,.82,-.12]} scale={[.88,.68,.78]}><sphereGeometry args={[1,40,40]}/><meshStandardMaterial color="#17172c" metalness={.22} roughness={.3}/></mesh>
  <mesh position={[-.33,.28,.64]}><sphereGeometry args={[.075,24,24]}/><meshStandardMaterial color="#17172c"/></mesh><mesh position={[.33,.28,.64]}><sphereGeometry args={[.075,24,24]}/><meshStandardMaterial color="#17172c"/></mesh>
  <mesh position={[-.33,.3,.705]}><sphereGeometry args={[.027,16,16]}/><meshBasicMaterial color="#8cecff"/></mesh><mesh position={[.33,.3,.705]}><sphereGeometry args={[.027,16,16]}/><meshBasicMaterial color="#8cecff"/></mesh>
  <mesh ref={mouth} position={[0,-.22,.69]} scale={[.16,.3,.045]}><sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#6e3448"/></mesh>
  <mesh position={[0,-.48,.1]} scale={[.55,.36,.48]}><sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#b9c8dc" metalness={.65} roughness={.25}/></mesh>
  <mesh position={[0,-1.18,0]} scale={[1.05,.78,.55]}><sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#263b61" metalness={.5} roughness={.3}/></mesh>
  <mesh position={[0,-1.18,.48]} scale={[.55,.6,.08]}><sphereGeometry args={[1,24,20]}/><meshStandardMaterial color="#8ee9ff" emissive="#235d88" emissiveIntensity={.8}/></mesh>
  <mesh position={[-.86,.05,0]} rotation={[0,0,-.15]}><torusGeometry args={[.14,.045,12,32]}/><meshStandardMaterial color="#8ee9ff" emissive="#227aa3"/></mesh><mesh position={[.86,.05,0]} rotation={[0,0,.15]}><torusGeometry args={[.14,.045,12,32]}/><meshStandardMaterial color="#8ee9ff" emissive="#227aa3"/></mesh>
 </group>}
export default function Avatar({speaking,listening}:{speaking:boolean;listening:boolean}){return <div className="avatar-stage"><Canvas camera={{position:[0,0,5.1],fov:38}} dpr={[1,1.6]}><ambientLight intensity={1.5}/><pointLight position={[3,3,4]} intensity={35} color="#77dfff"/><pointLight position={[-3,1,2]} intensity={22} color="#a77aff"/><Environment preset="city"/><Float speed={1.3} rotationIntensity={.12} floatIntensity={.25}><Head speaking={speaking}/></Float><Sparkles count={45} scale={4.2} size={2} speed={.35} color="#82eaff"/></Canvas><div className={`avatar-orbit ${listening?'listening':''}`}></div><div className="avatar-glow"></div></div>}
