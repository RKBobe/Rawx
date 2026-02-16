import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';

const PhaserGame = ({ onEncounter }) => {
  const gameRef = useRef(null);

  useEffect(() => {
    let player;
    let joyBase;
    let joyKnob;
    let isMoving = false;
    let startPoint = { x: 0, y: 0 };
    let moveVec = { x: 0, y: 0 };

    function preload() {
      this.load.spritesheet('player', 'https://labs.phaser.io/assets/sprites/dude.png', {
        frameWidth: 32, frameHeight: 48
      });
    }

    function create() {
      const scene = this;
      scene.physics.world.setBounds(0, 0, 3000, 3000);

      // 1. Re-initialize Animations (Crucial for visibility)
      scene.anims.create({
        key: 'walk-left',
        frames: scene.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
        frameRate: 10, repeat: -1
      });
      scene.anims.create({
        key: 'idle',
        frames: [ { key: 'player', frame: 4 } ],
        frameRate: 20
      });
      scene.anims.create({
        key: 'walk-right',
        frames: scene.anims.generateFrameNumbers('player', { start: 5, end: 8 }),
        frameRate: 10, repeat: -1
      });

      // 2. Create Player
      player = scene.physics.add.sprite(1500, 1500, 'player');
      player.setCollideWorldBounds(true);
      player.setDepth(5);

      // 3. Setup Camera
      scene.cameras.main.startFollow(player, true, 0.1, 0.1);

      // 4. Joystick Graphics
      joyBase = scene.add.circle(0, 0, 50, 0xffffff, 0.2).setVisible(false).setScrollFactor(0).setDepth(100);
      joyKnob = scene.add.circle(0, 0, 25, 0xffffff, 0.5).setVisible(false).setScrollFactor(0).setDepth(101);

      // 5. Input Listeners
      scene.input.on('pointerdown', (pointer) => {
        isMoving = true;
        startPoint = { x: pointer.x, y: pointer.y };
        joyBase.setPosition(pointer.x, pointer.y).setVisible(true);
        joyKnob.setPosition(pointer.x, pointer.y).setVisible(true);
      });

      scene.input.on('pointermove', (pointer) => {
        if (!isMoving) return;
        
        const dist = Phaser.Math.Distance.Between(startPoint.x, startPoint.y, pointer.x, pointer.y);
        const angle = Phaser.Math.Angle.Between(startPoint.x, startPoint.y, pointer.x, pointer.y);
        const maxDist = 60;
        const moveDist = Math.min(dist, maxDist);

        joyKnob.setPosition(
          startPoint.x + Math.cos(angle) * moveDist,
          startPoint.y + Math.sin(angle) * moveDist
        );

        moveVec = {
          x: Math.cos(angle) * (moveDist / maxDist),
          y: Math.sin(angle) * (moveDist / maxDist)
        };
      });

      scene.input.on('pointerup', () => {
        isMoving = false;
        joyBase.setVisible(false);
        joyKnob.setVisible(false);
        moveVec = { x: 0, y: 0 };
      });
    }

    function update() {
      if (!player) return;

      const speed = 200;
      if (isMoving && (Math.abs(moveVec.x) > 0.1 || Math.abs(moveVec.y) > 0.1)) {
        player.setVelocity(moveVec.x * speed, moveVec.y * speed);
        
        // Determine animation based on x-axis priority
        if (moveVec.x < -0.1) {
          player.anims.play('walk-left', true);
        } else if (moveVec.x > 0.1) {
          player.anims.play('walk-right', true);
        }
      } else {
        player.setVelocity(0);
        player.anims.play('idle');
      }
    }

    const config = {
      type: Phaser.AUTO,
      parent: 'phaser-container',
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#0b0b0b',
      physics: { default: 'arcade' },
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
      },
      scene: { preload, create, update }
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    return () => {
      if (gameRef.current) gameRef.current.destroy(true);
    };
  }, [onEncounter]);

  return <div id="phaser-container" />;
};

export default PhaserGame;