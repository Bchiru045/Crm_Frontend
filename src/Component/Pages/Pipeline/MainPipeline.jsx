import React, { useState } from 'react';
import {
  DragDropContext,
  Droppable,
  Draggable,
} from 'react-beautiful-dnd';
import {
  FaComments,
  FaClock,
  FaUser,
  FaCheckCircle,
  FaTimesCircle,
  FaPlus,
  FaDollarSign,
  FaBuilding,
  FaCalendar,
} from 'react-icons/fa';
import { toast } from 'react-hot-toast';

const MainPipeline = () => {
  const [columns, setColumns] = useState({
    negotiation: {
      name: 'Negotiation',
      items: [
        {
          id: '1',
          title: 'Acme Corp Deal',
          company: 'Acme Corporation',
          value: 50000,
          probability: 60,
          expectedCloseDate: '2024-03-15',
          contact: 'John Smith',
          lastActivity: 'Email sent 2 days ago',
        },
      ],
    },
    ongoing: {
      name: 'Ongoing',
      items: [
        {
          id: '2',
          title: 'Beta LLC Project',
          company: 'Beta LLC',
          value: 75000,
          probability: 45,
          expectedCloseDate: '2024-03-20',
          contact: 'Sarah Johnson',
          lastActivity: 'Meeting scheduled',
        },
      ],
    },
    own: {
      name: 'Own',
      items: [
        {
          id: '3',
          title: 'Initech Sales',
          company: 'Initech',
          value: 30000,
          probability: 70,
          expectedCloseDate: '2024-04-01',
          contact: 'Peter Gibbons',
          lastActivity: 'Call scheduled',
        },
      ],
    },
    closed: {
      name: 'Closed',
      items: [
        {
          id: '4',
          title: 'Umbrella Corp Deal',
          company: 'Umbrella Corp',
          value: 60000,
          probability: 100,
          expectedCloseDate: '2024-03-10',
          contact: 'Alice Abernathy',
          lastActivity: 'Deal signed',
        },
      ],
    },
    cancel: {
      name: 'Cancel',
      items: [
        {
          id: '5',
          title: 'Canceled Project',
          company: 'Wonka Industries',
          value: 0,
          probability: 0,
          expectedCloseDate: '',
          contact: 'Willy Wonka',
          lastActivity: 'Client backed out',
        },
      ],
    },
  });

  const stageColors = {
    negotiation: 'from-blue-500 to-blue-600',
    ongoing: 'from-green-500 to-green-600',
    own: 'from-purple-500 to-purple-600',
    closed: 'from-gray-500 to-gray-600',
    cancel: 'from-red-500 to-red-600',
  };

  const stageIcons = {
    negotiation: <FaComments className="w-5 h-5" />,
    ongoing: <FaClock className="w-5 h-5" />,
    own: <FaUser className="w-5 h-5" />,
    closed: <FaCheckCircle className="w-5 h-5" />,
    cancel: <FaTimesCircle className="w-5 h-5" />,
  };

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceCol = columns[source.droppableId];
    const destCol = columns[destination.droppableId];
    const sourceItems = [...sourceCol.items];
    const destItems = [...destCol.items];

    const [movedItem] = sourceItems.splice(source.index, 1);

    if (source.droppableId === destination.droppableId) {
      sourceItems.splice(destination.index, 0, movedItem);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceCol,
          items: sourceItems,
        },
      });
    } else {
      destItems.splice(destination.index, 0, movedItem);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceCol,
          items: sourceItems,
        },
        [destination.droppableId]: {
          ...destCol,
          items: destItems,
        },
      });
      toast.success(`Moved to ${destCol.name}`);
    }
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value ?? 0);

  return (
    <div className="p-6 bg-gray-100 min-h-screen overflow-x-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Deal Pipeline</h1>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex space-x-4 w-[190px]">
          {Object.entries(columns).map(([colId, column]) => (
            <div key={colId} className="w-full flex-shrink-0">
              <div className={`rounded-lg overflow-hidden shadow-lg`}>
                <div
                  className={`p-3 text-white bg-gradient-to-r ${stageColors[colId]} flex justify-between items-center`}
                >
                  <div className="flex items-center gap-2">
                    {stageIcons[colId]}
                    <h2 className="font-semibold">{column.name}</h2>
                  </div>
                  <span className="text-sm bg-white/30 px-2 py-1 rounded">
                    {column.items.length}
                  </span>
                </div>

                <Droppable droppableId={colId}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`p-3 min-h-[500px] transition-colors ${
                        snapshot.isDraggingOver ? 'bg-blue-50' : 'bg-white'
                      }`}
                    >
                      {column.items.map((item, index) => (
                        <Draggable key={item.id} draggableId={item.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white border rounded-lg p-3 mb-3 shadow-sm ${
                                snapshot.isDragging ? 'shadow-md' : ''
                              }`}
                            >
                              <h3 className="font-semibold text-gray-800 mb-1">
                                {item.title}
                              </h3>
                              <p className="text-sm text-gray-600 flex items-center mb-1">
                                <FaBuilding className="mr-1" /> {item.company}
                              </p>
                              <p className="text-green-600 font-medium mb-1 flex items-center">
                                <FaDollarSign className="mr-1" />
                                {formatCurrency(item.value)}
                              </p>
                              <p className="text-sm text-gray-600 mb-1 flex items-center">
                                <FaCalendar className="mr-1" />
                                {item.expectedCloseDate || 'N/A'}
                              </p>
                              <p className="text-sm text-gray-500">
                                {item.lastActivity}
                              </p>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

export default MainPipeline;
