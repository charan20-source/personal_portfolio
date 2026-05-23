/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useMemo } from "react";
import * as d3 from "d3";
import { DOMAINS, DomainData } from "../constants";

interface Node extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  color: string;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string | Node;
  target: string | Node;
}

interface ObsidianGraphProps {
  onSelect: (domain: DomainData) => void;
}

const ObsidianGraph: React.FC<ObsidianGraphProps> = ({ onSelect }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes: Node[] = useMemo(
    () => [
      { id: "tech", name: "Tech", color: "#D08C60" },
      { id: "business", name: "Business", color: "#D08C60" },
      { id: "finance", name: "Finance", color: "#D08C60" },
      { id: "product", name: "Product", color: "#9B9B7A" },
      { id: "ME", name: "ME", color: "#2F241E" },
    ],
    [],
  );

  const links: Link[] = useMemo(
    () => [
      { source: "tech", target: "ME" },
      { source: "business", target: "tech" },
      { source: "finance", target: "tech" },
      { source: "product", target: "tech" },
    ],
    [],
  );

  const initialData = useMemo(() => ({ nodes, links }), [nodes, links]);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    // ... animation loop follows

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Calculate positions
    const centerX = width / 2;
    const isLg = width >= 1024;
    const isMd = width >= 768;

    // Tech target position (top right corner of text)
    const techTargetX = isMd ? width * 0.8 - centerX : width * 0.7 - centerX;
    const techTargetY = isMd
      ? height * 0.25 - height / 2
      : height * 0.1 - height / 2;

    // Calculate head position (approx ~25% from left, ~60% from top of the assumed 16:9 image)
    const imgW = width >= 1024 ? 500 : width >= 768 ? 400 : width < 640 ? 180 : 240;
    const rightOff = width >= 768 ? 32 : 16;
    const bottomOff = width >= 768 ? 32 : 16;
    const imgH = imgW * 0.5625;
    const headX = width - rightOff - imgW + imgW * 0.25;
    const headY = height - bottomOff - imgH + imgH * 0.6;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous renders

    // Main container group
    const g = svg.append("g").attr("class", "main-group");
    const fixedLayer = svg.append("g").attr("class", "static-layer");

    // Links (defined early so zoom can use it)
    const link = g
      .append("g")
      .attr("class", "links")
      .selectAll("line")
      .data(initialData.links)
      .enter()
      .append("line")
      .attr("stroke", "#000")
      .attr("stroke-opacity", 0.15)
      .attr("stroke-width", 1.5);

    const updateLinks = (transform: d3.ZoomTransform) => {
      const staticMeInG = {
        x: (headX - transform.x) / transform.k,
        y: (headY - transform.y) / transform.k,
      };

      link
        .attr("x1", (d) => {
          const s = d.source as Node;
          return s.id === "ME" ? staticMeInG.x : s.x!;
        })
        .attr("y1", (d) => {
          const s = d.source as Node;
          return s.id === "ME" ? staticMeInG.y : s.y!;
        })
        .attr("x2", (d) => {
          const t = d.target as Node;
          return t.id === "ME" ? staticMeInG.x : t.x!;
        })
        .attr("y2", (d) => {
          const t = d.target as Node;
          return t.id === "ME" ? staticMeInG.y : t.y!;
        });
    };

    // Pan behavior only
    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 1])
      .filter((event) => {
        // Disable scroll zoom entirely to allow page scroll
        if (event.type === "wheel") return false;
        return !event.ctrlKey;
      })
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
        updateLinks(event.transform);
      })
      .on("end", () => {
        // Smooth snap back to center
        svg.transition()
          .duration(800)
          .ease(d3.easeCubicOut)
          .call(
            zoom.transform,
            d3.zoomIdentity.translate(width / 2, height / 2)
          );
      });

    // Disable double click zoom too
    svg.call(zoom).on("dblclick.zoom", null);

    // Initial transform to center the graph
    svg.call(
      zoom.transform,
      d3.zoomIdentity.translate(centerX, height / 2).scale(1),
    );

    // Force Simulation
    const simulation = d3
      .forceSimulation<Node>(initialData.nodes)
      .force(
        "link",
        d3
          .forceLink<Node, Link>(initialData.links)
          .id((d) => d.id)
          .distance(isMd ? 120 : 80),
      )
      .force(
        "charge",
        d3
          .forceManyBody<Node>()
          .strength((d) =>
            d.id === "ME" ? (isMd ? -500 : -300) : isMd ? -200 : -100,
          ),
      )
      .force(
        "x",
        d3
          .forceX<Node>((d) => (d.id === "tech" ? techTargetX : 0))
          .strength((d) => (d.id === "tech" ? 0.5 : 0)),
      )
      .force(
        "y",
        d3
          .forceY<Node>((d) => (d.id === "tech" ? techTargetY : 0))
          .strength((d) => (d.id === "tech" ? 0.5 : 0)),
      )
      .force("collision", d3.forceCollide().radius(isMd ? 80 : 50))
      .velocityDecay(0.4)
      .alphaTarget(0.02); // Keep the simulation alive for permanent floating effect

    // Pin the ME node (black box) to the head of the character in the bottom right
    const meNode = initialData.nodes.find((n) => n.id === "ME");
    if (meNode) {
      // Still need fixed simulated position for force interaction
      meNode.fx = headX - centerX;
      meNode.fy = headY - height / 2;
    }

    // Nodes container (Only domain nodes go in the panning group)
    const nodeSelection = g
      .append("g")
      .attr("class", "nodes")
      .selectAll<SVGGElement, Node>("g.node")
      .data(initialData.nodes.filter((d) => d.id !== "ME"))
      .enter()
      .append("g")
      .attr("class", "node")
      .style("cursor", "pointer")
      .on("mouseenter", function (event, d) {
        if (d.id === "ME") return;
        setHoveredNode(d.id);

        d3.select(this)
          .select("rect")
          .transition()
          .duration(200)
          .attr("stroke-width", 8)
          .attr("transform", "scale(1.05)");

        link
          .transition()
          .duration(200)
          .attr("stroke-opacity", (l) =>
            (l.source as Node).id === d.id || (l.target as Node).id === d.id
              ? 0.8
              : 0.05,
          )
          .attr("stroke-width", (l) =>
            (l.source as Node).id === d.id || (l.target as Node).id === d.id
              ? 3
              : 1.5,
          );
      })
      .on("mouseleave", function () {
        setHoveredNode(null);

        g.selectAll<SVGGElement, Node>("g.node")
          .select("rect")
          .transition()
          .duration(200)
          .attr("stroke-width", (d) => (d.id === "ME" ? 0 : 4))
          .attr("transform", "scale(1)");

        link
          .transition()
          .duration(200)
          .attr("stroke-opacity", 0.15)
          .attr("stroke-width", 1.5);
      })
      .on("click", (event, d) => {
        if (event.defaultPrevented) return; // ignore drag
        let targetId = d.id;
        if (targetId === "business" || targetId === "product") {
          targetId = "business-product";
        }
        const domain = DOMAINS.find((dm) => dm.id === targetId);
        if (domain) onSelect(domain);
      })
      .call(
        d3
          .drag<SVGGElement, Node>()
          .on("start", dragstarted)
          .on("drag", dragged)
          .on("end", dragended) as any,
      );

    // Node Visuals for Domain Nodes
    nodeSelection.each(function (d) {
      const el = d3.select(this);
      el.append("rect")
        .attr("width", 84)
        .attr("height", 84)
        .attr("x", -42)
        .attr("y", -42)
        .attr("fill", "#fff")
        .attr("stroke", "#000")
        .attr("stroke-width", 4)
        .style("filter", "drop-shadow(6px 6px 0px rgba(0,0,0,0.15))");

      el.append("text")
        .attr("text-anchor", "middle")
        .attr("dominant-baseline", "central")
        .attr("font-family", '"Bebas Neue", sans-serif')
        .attr("font-weight", "900")
        .attr("font-size", "24px")
        .attr("fill", "#000")
        .text(d.id.toUpperCase());
    });

    // Special "ME" Node in Static Layer
    const staticMe = fixedLayer
      .append("g")
      .attr("class", "node-me")
      .attr("transform", `translate(${headX}, ${headY})`);

    staticMe
      .append("rect")
      .attr("width", 21)
      .attr("height", 21)
      .attr("x", -10.5)
      .attr("y", -10.5)
      .attr("fill", "#000")
      .attr("transform", "rotate(45)");

    staticMe
      .append("rect")
      .attr("width", 4)
      .attr("height", 4)
      .attr("x", -2)
      .attr("y", -2)
      .attr("fill", "#fff")
      .attr("transform", "rotate(45)");

    const labelGroup = staticMe.append("g").attr("transform", "translate(0, 25)");

    labelGroup
      .append("rect")
      .attr("x", -28)
      .attr("y", -6)
      .attr("width", 56)
      .attr("height", 12)
      .attr("fill", "#000");

    labelGroup
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "central")
      .attr("font-family", "monospace")
      .attr("font-weight", "bold")
      .attr("font-size", "7px")
      .attr("fill", "#fff")
      .text("ME");

    // Draggable behavior
    function dragstarted(event: any, d: Node) {
      if (d.id === "ME") return;
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: any, d: Node) {
      if (d.id === "ME") return;
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: Node) {
      if (d.id === "ME") return;
      if (!event.active) simulation.alphaTarget(0.02); // Return to baseline instead of 0
      d.fx = null;
      d.fy = null;
    }

    // Tick update
    simulation.on("tick", () => {
      const transform = d3.zoomTransform(svgRef.current!);
      const time = Date.now() * 0.002;
      const padding = 60; // radius + shadow margin

      // Define boundaries in simulation space (relative to current zoom)
      const xMin = (-transform.x + padding) / transform.k;
      const xMax = (width - transform.x - padding) / transform.k;
      const yMin = (-transform.y + padding) / transform.k;
      const yMax = (height - transform.y - padding) / transform.k;

      // Mapping fixed screen position back to Simulation/Group space for the ME end of links
      const staticMeInG = {
        x: (headX - transform.x) / transform.k,
        y: (headY - transform.y) / transform.k,
      };

      initialData.nodes.forEach((n, i) => {
        // Update simulation fixed position for ME node to stay roughly in sync with its screen position
        // so forces (charge, link) still make sense.
        if (n.id === "ME") {
          n.fx = staticMeInG.x;
          n.fy = staticMeInG.y;
          return;
        }

        // Apply boundaries and soft bounce
        if (n.x! < xMin) {
          n.x = xMin;
          if (n.vx !== undefined) n.vx *= -0.8; // Bounce factor
        } else if (n.x! > xMax) {
          n.x = xMax;
          if (n.vx !== undefined) n.vx *= -0.8;
        }

        if (n.y! < yMin) {
          n.y = yMin;
          if (n.vy !== undefined) n.vy *= -0.8;
        } else if (n.y! > yMax) {
          n.y = yMax;
          if (n.vy !== undefined) n.vy *= -0.8;
        }

        // Apply gentle floating oscillation to nodes not being dragged
        if (n.fx === undefined || n.fx === null) {
          const phase = i * 0.7;
          const strength = 0.35; // Standard strength

          if (n.vx !== undefined) n.vx += Math.sin(time + phase) * strength;
          if (n.vy !== undefined)
            n.vy += Math.cos(time * 0.8 + phase) * strength;
        }
      });

      updateLinks(transform);

      nodeSelection.attr("transform", (d) => `translate(${d.x},${d.y})`);
    });

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      svg.attr("width", w).attr("height", h);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      simulation.stop();
      window.removeEventListener("resize", handleResize);
    };
  }, [initialData, onSelect]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-transparent overflow-hidden flex flex-col"
    >
      <svg
        ref={svgRef}
        className="w-full h-full cursor-move"
        style={{ touchAction: "none" }}
      />

    </div>
  );
};

export default ObsidianGraph;
