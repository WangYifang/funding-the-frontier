import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

// Define the data structure for nodes and links
interface Node {
  id: number;
  label: string;
}

interface Link {
  source: number;
  target: number;
}


// test data
const testYear = {
        "year": 1967,
        "lineimg":"1967line.png",
        "links": [
            { "source": "dog", "target": "horse", "width": 2 },
            { "source": "dog", "target": "cow", "width": 3 },
            { "source": "horse", "target": "cow", "width": 1 },
            { "source": "cat", "target": "dog", "width": 1 },
            { "source": "cat", "target": "horse", "width": 2 },
            { "source": "cat", "target": "cow", "width": 1 },
            { "source": "dog", "target": "cat", "width": 2 },
            { "source": "horse", "target": "dog", "width": 3 },
            { "source": "cow", "target": "cat", "width": 2 }
        ], 
        "animals": [
             {
                "name": "dog",
                "id": -1,
                "img": require("./dog.jpg"),
                "size": 5,
                "color": "green"
            },
            {
                "name": "cat",
                "id": -1,
                "img": require("./cat.jpg"),
                "size": 1,
                "color": "green"
            },
            {
                "name": "horse",
                "id": 1,
                "img": require("./horse.jpeg"),
                "size": 1,
                "color": "blue"
            },
            {
                "name": "cow",
                "id": 2,
                "img": require("./cow.jpg"),
                "size": 1,
                "color": "blue"
            }

        ]
    }

const ArcDiagram: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const width = 400;
  const height = 800;

  // Generate data
  const generateDataFromTestYear = (testYear: any) => {
    const nodes = testYear.animals.map((animal: any, index: number) => ({
      id: index,
      label: animal.name,
      imgPath: animal.img,
      size: animal.size,
      color: animal.color
    }));

    const links = testYear.links.map((link: any) => ({
      source: nodes.findIndex((node: any) => node.label === link.source),
      target: nodes.findIndex((node: any) => node.label === link.target),
      weight: link.width
    }));

    console.log("Generated nodes:", nodes);
    console.log("Generated links:", links);

    return { nodes, links };
  };

  const { nodes, links } = generateDataFromTestYear(testYear);
  console.log(nodes, links);

  useEffect(() => {
    if (!svgRef.current) return;

    // Set up the SVG
    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    // Define the y scale based on the node count
    const yScale = d3.scalePoint<number>()
      .domain(nodes.map((node: any) => node.id))
      .range([50, height - 50]);

    // Function to generate path for links with animation
    const generateAnimatedPath = (d: any, progress: number) => {
      const y1 = yScale(d.source)!;
      const y2 = yScale(d.target)!;
      const r = Math.abs(y2 - y1) / 2;
      const endY = y1 + (y2 - y1) * progress;
      return `M 50,${y1} A ${r},${r} 0 0,${y1 < y2 ? 1 : 0} 50,${endY}`;
    };

    // Add nodes as images
    svg.selectAll('image')
      .data(nodes)
      .join('image')
      .attr('x', (d: any) => 50 - Math.log(d.size + 1) * 20) // Center the image using log scale
      .attr('y', (d: any) => yScale(d.id)! - Math.log(d.size + 1) * 20) // Center the image using log scale
      .attr('width', (d: any) => Math.log(d.size + 1) * 40) // Diameter as width using log scale
      .attr('height', (d: any) => Math.log(d.size + 1) * 40) // Diameter as height using log scale
      .attr('href', (d: any) => d.imgPath) // Use href instead of xlink:href for SVG in React
      .style('cursor', 'pointer')
      .on('error', function() {
        d3.select(this).attr('href', `${process.env.PUBLIC_URL}/images/placeholder.jpg`);
      })
      .on('click', (event, d: any) => {
        // Hide all links
        svg.selectAll('path')
          .transition()
          .duration(500)
          .attr('opacity', 0);

        // Highlight and animate links from this node
        svg.selectAll('path')
          .filter((link: any) => link.source === d.id)
          .transition()
          .delay(500)
          .duration(900)
          .attr('opacity', 0.7)
          .attrTween('d', function(d: any) {
            return function(t: number) {
              return generateAnimatedPath(d, t);
            };
          });
      });

    // Add labels
    svg.selectAll('text')
      .data(nodes)
      .join('text')
      .attr('x', 70)
      .attr('y', (d: any) => yScale(d.id)!)
      .attr('text-anchor', 'start')
      .attr('font-size', '10px')
      .text((d: any) => d.label);

    // Add links as arcs
    svg.selectAll('path')
      .data(links)
      .join('path')
      .attr('d', (d: any) => {
        const y1 = yScale(d.source)!;
        const y2 = yScale(d.target)!;
        const r = Math.abs(y2 - y1) / 2;
        return `M 50,${y1} A ${r},${r} 0 0,${y1 < y2 ? 1 : 0} 50,${y2}`;
      })
      .attr('fill', 'none')
      .attr('stroke', 'gray')
      .attr('stroke-width', (d: any) => d.weight) // Use weight to set stroke width
      .attr('opacity', 0.7); // Add opacity

  }, [nodes, links, width, height]);

  return <svg ref={svgRef} />;
};

export default ArcDiagram;
