import initJolt from 'jolt-physics/wasm-compat';
export async function makePhysics(n,span,heights){
 const J=await initJolt(), s=new J.JoltSettings();
 s.mMaxBodies=128;s.mMaxBodyPairs=256;s.mMaxContactConstraints=128;s.mMaxWorkerThreads=0;
 const pair=new J.ObjectLayerPairFilterTable(2);pair.EnableCollision(0,1);pair.EnableCollision(1,1);
 const bp=new J.BroadPhaseLayerInterfaceTable(2,2);
 const l0=new J.BroadPhaseLayer(0),l1=new J.BroadPhaseLayer(1);bp.MapObjectToBroadPhaseLayer(0,l0);bp.MapObjectToBroadPhaseLayer(1,l1);J.destroy(l0);J.destroy(l1);
 s.mObjectLayerPairFilter=pair;s.mBroadPhaseLayerInterface=bp;s.mObjectVsBroadPhaseLayerFilter=new J.ObjectVsBroadPhaseLayerFilterTable(bp,2,pair,2);
 const world=new J.JoltInterface(s);J.destroy(s);
 const bi=world.GetPhysicsSystem().GetBodyInterface(), q=new J.Quat(0,0,0,1);
 function body(shape,x,y,z,dynamic,friction=.6){
   const p=new J.RVec3(x,y,z), cfg=new J.BodyCreationSettings(shape,p,q,dynamic?J.EMotionType_Dynamic:J.EMotionType_Static,dynamic?1:0);
   cfg.mFriction=friction;cfg.mRestitution=.08;
   const b=bi.CreateBody(cfg);J.destroy(cfg);J.destroy(p);bi.AddBody(b.GetID(),J.EActivation_Activate);return b;
 }
 const hs=new J.HeightFieldShapeSettings();
 hs.mOffset.Set(-span/2,0,-span/2);hs.mScale.Set(span/(n-1),1,span/(n-1));hs.mSampleCount=n;hs.mBlockSize=2;hs.mBitsPerSample=8;
 hs.mMinHeightValue=-.8;hs.mMaxHeightValue=5.6;hs.mHeightSamples.resize(n*n);
 const heap=()=>new Float32Array(J.HEAPF32.buffer,J.getPointer(hs.mHeightSamples.data()),n*n);heap().set(heights);
 const result=hs.Create();if(result.HasError())throw Error('heightfield creation failed');
 const terrain=body(result.Get(),0,0,0,false);J.destroy(result);J.destroy(hs);
 const shape=J.castObject(terrain.GetShape(),J.HeightFieldShape), ptr=J._webidl_malloc(n*n*4);
 const objects=[];let revision=0;
 function update(h){
   new Float32Array(J.HEAPF32.buffer,ptr,n*n).set(h);
   shape.SetHeights(0,0,n,n,ptr,n,world.GetTempAllocator());
   bi.NotifyShapeChanged(terrain.GetID(),terrain.GetCenterOfMassPosition(),false,J.EActivation_Activate);
   for(const o of objects)bi.ActivateBody(o.GetID());revision++;
 }
 function sphere(r,x,y,z){const sh=new J.SphereShape(r,null);sh.SetDensity(40);const b=body(sh,x,y,z,true,.55);objects.push(b);return b;}
 function barrel(x,y,z){const sh=new J.CylinderShape(.35,.30,.035,null);sh.SetDensity(55);const b=body(sh,x,y,z,true,.7);objects.push(b);return b;}
 function impulse(b,x,y,z){const v=new J.Vec3(x,y,z);bi.AddImpulse(b.GetID(),v);J.destroy(v);}
 function reset(b,x,y,z){const p=new J.RVec3(x,y,z),v=new J.Vec3(0,0,0);bi.SetPositionAndRotation(b.GetID(),p,q,J.EActivation_Activate);bi.SetLinearVelocity(b.GetID(),v);bi.SetAngularVelocity(b.GetID(),v);J.destroy(p);J.destroy(v);}
 function read(b){const p=b.GetPosition(),rot=b.GetRotation();return {p:[p.GetX(),p.GetY(),p.GetZ()],q:[rot.GetX(),rot.GetY(),rot.GetZ(),rot.GetW()]};}
 function sample(ix,iz){const p=shape.GetPosition(ix,iz);const y=p.GetY();J.destroy(p);return y;}
 return {step:()=>world.Step(1/60,1),update,sphere,barrel,impulse,reset,read,sample,get revision(){return revision}};
}
