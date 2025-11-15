window.addEventListener('DOMContentLoaded', function(){
    var canvas = document.getElementById('renderCanvas');
    var engine = new BABYLON.Engine(canvas, true);
    var scene = new BABYLON.Scene(engine);
    scene.collisionsEnabled = true;

    // Enable physics
    var cannonPlugin = new BABYLON.CannonJSPlugin();
    scene.enablePhysics(new BABYLON.Vector3(0, -9.81, 0), cannonPlugin);

    // Create a FreeCamera, and set its position to (x:0, y:5, z:-10)
    var camera = new BABYLON.FreeCamera("camera1", new BABYLON.Vector3(0, 5, -10), scene);
    camera.checkCollisions = true;
    camera.applyGravity = true;

    // Attach the camera to the canvas
    camera.attachControl(canvas, true);

    // Set some basic camera settings
    camera.keysUp.push(87);    // W
    camera.keysDown.push(83);   // S
    camera.keysLeft.push(65);   // A
    camera.keysRight.push(68);  // D
    camera.speed = 0.5;
    camera.inertia = 0.9;

    // Add lights to the scene
    var light = new BABYLON.HemisphericLight("light1", new BABYLON.Vector3(0, 1, 0), scene);
    light.intensity = 0.7;
    var light2 = new BABYLON.DirectionalLight("dir01", new BABYLON.Vector3(0, -0.5, -1.0), scene);
    light2.position = new BABYLON.Vector3(0, 5, 5);

    // Create materials
    var woodMaterial = new BABYLON.StandardMaterial("woodMaterial", scene);
    woodMaterial.diffuseTexture = new BABYLON.Texture("assets/wood.png", scene);

    var metalMaterial = new BABYLON.StandardMaterial("metalMaterial", scene);
    metalMaterial.diffuseTexture = new BABYLON.Texture("assets/metal.jpg", scene);

    // Create the AK-47 model
    var ak47 = new BABYLON.TransformNode("ak47");

    var receiver = BABYLON.MeshBuilder.CreateBox("receiver", {width: 0.5, height: 0.2, depth: 2}, scene);
    receiver.parent = ak47;
    receiver.position = new BABYLON.Vector3(0, 0, 0);
    receiver.material = metalMaterial;

    var barrel = BABYLON.MeshBuilder.CreateCylinder("barrel", {height: 1.5, diameter: 0.1}, scene);
    barrel.parent = ak47;
    barrel.position = new BABYLON.Vector3(0, 0.05, 1.75);
    barrel.material = metalMaterial;

    var gasTube = BABYLON.MeshBuilder.CreateCylinder("gasTube", {height: 1, diameter: 0.08}, scene);
    gasTube.parent = ak47;
    gasTube.position = new BABYLON.Vector3(0, 0.15, 1);
    gasTube.material = metalMaterial;

    var stock = BABYLON.MeshBuilder.CreateBox("stock", {width: 0.2, height: 0.1, depth: 1.5}, scene);
    stock.parent = ak47;
    stock.position = new BABYLON.Vector3(0, -0.05, -1.25);
    stock.rotation.x = 0.2;
    stock.material = woodMaterial;

    var pistolGrip = BABYLON.MeshBuilder.CreateBox("pistolGrip", {width: 0.15, height: 0.5, depth: 0.2}, scene);
    pistolGrip.parent = ak47;
    pistolGrip.position = new BABYLON.Vector3(0, -0.2, -0.25);
    pistolGrip.rotation.x = -0.3;
    pistolGrip.material = woodMaterial;

    var handguard = BABYLON.MeshBuilder.CreateBox("handguard", {width: 0.2, height: 0.15, depth: 1}, scene);
    handguard.parent = ak47;
    handguard.position = new BABYLON.Vector3(0, 0, 0.75);
    handguard.material = woodMaterial;

    var magazine = BABYLON.MeshBuilder.CreateBox("magazine", {width: 0.1, height: 0.6, depth: 0.5}, scene);
    magazine.parent = ak47;
    magazine.position = new BABYLON.Vector3(0, -0.4, 0.25);
    magazine.rotation.x = 0.5;
    magazine.material = metalMaterial;

    // Attach AK-47 to the camera
    ak47.parent = camera;
    ak47.position = new BABYLON.Vector3(1, -1, 3);
    ak47.rotation = new BABYLON.Vector3(0, -Math.PI / 2, 0);

    // Create a ground plane
    var ground = BABYLON.MeshBuilder.CreateGround("ground", {width: 50, height: 50}, scene);
    ground.checkCollisions = true;
    ground.physicsImpostor = new BABYLON.PhysicsImpostor(ground, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 0, restitution: 0.9 }, scene);

    // Create some obstacles
    var box1 = BABYLON.MeshBuilder.CreateBox("box1", {size: 2}, scene);
    box1.position = new BABYLON.Vector3(5, 1, 5);
    box1.checkCollisions = true;
    box1.physicsImpostor = new BABYLON.PhysicsImpostor(box1, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 1, restitution: 0.9 }, scene);

    var box2 = BABYLON.MeshBuilder.CreateBox("box2", {size: 2}, scene);
    box2.position = new BABYLON.Vector3(-5, 1, -5);
    box2.checkCollisions = true;
    box2.physicsImpostor = new BABYLON.PhysicsImpostor(box2, BABYLON.PhysicsImpostor.BoxImpostor, { mass: 1, restitution: 0.9 }, scene);

    // Shooting mechanics
    canvas.addEventListener("mousedown", function(evt) {
        if (evt.button === 0) {
            var bullet = BABYLON.MeshBuilder.CreateSphere("bullet", {diameter: 0.1}, scene);
            bullet.position = camera.position.clone();
            var forward = new BABYLON.Vector3(0,0,1);
            forward = BABYLON.Vector3.TransformCoordinates(forward, camera.getWorldMatrix());
            var dir = forward.subtract(camera.position);
            dir = dir.normalize();
            bullet.physicsImpostor = new BABYLON.PhysicsImpostor(bullet, BABYLON.PhysicsImpostor.SphereImpostor, { mass: 1, restitution: 0.9 }, scene);
            bullet.physicsImpostor.applyImpulse(dir.scale(100), bullet.getAbsolutePosition());
            setTimeout(function() {
                bullet.dispose();
            }, 3000);
        }
    });

    engine.runRenderLoop(function(){
        scene.render();
    });

    window.addEventListener('resize', function(){
        engine.resize();
    });
});